from flask import Flask, request, jsonify
from flask_cors import CORS
import a2s
import time
import re
from rcon.source import Client

app = Flask(__name__)
CORS(app)

CACHE = {}
CACHE_EXPIRY = 5

def steamid_to_steam64(steamid):
    """Convert SteamID (STEAM_X:Y:Z) to Steam64 ID"""
    try:
        pattern = r'STEAM_([0-9]):([0-9]):([0-9]+)'
        match = re.match(pattern, steamid)
        if match:
            x, y, z = match.groups()
            steam64 = int(z) * 2 + 76561197960265728 + int(y)
            return str(steam64)
    except:
        pass
    return None

def parse_rcon_status(response):
    """Parse RCON status response to get all players including bots"""
    players = []
    lines = response.split('\n')
    
    print("=== RCON STATUS RESPONSE ===")
    for i, line in enumerate(lines):
        if i < 10 or 'STEAM_' in line or 'BOT' in line:
            print(f"Line {i}: {line.strip()}")
    print("=== END RCON RESPONSE ===")
    start_index = -1
    for i, line in enumerate(lines):
        if '# userid' in line and 'uniqueid' in line and 'connected' in line:
            start_index = i + 1
            break
    
    if start_index == -1:
        print("Could not find player list header in RCON response")
        return players
    
    print(f"Found player list starting at line {start_index}")
    for i in range(start_index, len(lines)):
        line = lines[i].strip()
        if not line or '#end' in line.lower():
            continue
        if not line.startswith('#'):
            continue
            
        print(f"Processing line: {line}")
        name_match = re.search(r'"([^"]*)"', line)
        if not name_match:
            print(f"No name found in line: {line}")
            continue
            
        name = name_match.group(1)
        print(f"Found name: {name}")
        name_end_pos = name_match.end()
        remaining_text = line[name_end_pos:].strip()
        
        steamid = "Unknown"
        duration = 0
        country = "Unknown"
        parts = remaining_text.split()
        
        for part in parts:
            if part.startswith('STEAM_'):
                steamid = part
                print(f"Found SteamID: {steamid}")
                break
            elif part == 'BOT':
                steamid = 'BOT'
                print(f"Found BOT")
                break
        
        time_match = re.search(r'(\d+):(\d+)', remaining_text)
        if time_match:
            minutes, seconds = int(time_match.group(1)), int(time_match.group(2))
            duration = minutes * 60 + seconds
            print(f"Found connection time: {minutes}:{seconds} -> {duration}s")
        if len(parts) > 0:
            last_part = parts[-1]
            if last_part.isupper() and 2 <= len(last_part) <= 3 and last_part != 'BOT':
                country = last_part
                print(f"Found country: {country}")
        
        players.append({
            'name': name,
            'steamid': steamid,
            'duration': duration,
            'score': 0, 
            'country': country
        })
        print(f"RCON Parsed: '{name}' -> SteamID: '{steamid}' -> Time: {duration}s -> Country: {country}")
    
    return players

def get_all_players(ip, port, rcon_password):
    """Get all players including bots using RCON"""
    try:
        with Client(ip, int(port), passwd=rcon_password, timeout=10) as client:
            response = client.run('status')
            players = parse_rcon_status(response)
            print(f"RCON successfully returned {len(players)} players")
            return players
    except Exception as e:
        print(f"RCON Connection Error: {e}")
        return []

def format_playtime(seconds):
    """Convert seconds to human readable time format"""
    if not seconds:
        return "0m"
    
    seconds = int(seconds)
    days = seconds // 86400
    hours = (seconds % 86400) // 3600
    minutes = (seconds % 3600) // 60
    secs = seconds % 60
    
    if days > 0:
        return f"{days}d {hours}h"
    elif hours > 0:
        return f"{hours}h {minutes}m"
    elif minutes > 0:
        return f"{minutes}m {secs}s"
    else:
        return f"{secs}s"

def get_player_type(player_name, steamid):
    """Determine player type based on name and SteamID"""
    name_upper = player_name.upper()
    steamid_upper = str(steamid).upper()
    if any(tv in name_upper for tv in ['TV', 'HLTV', 'SOURCETV', 'GOTV']):
        return "SourceTV"
    if (steamid_upper == 'BOT' or 
        any(bot in name_upper for bot in ['BOT', 'ZOMBIE', 'INFECTED', 'NPC', 'NOVᴧ ZOMBIE'])):
        return "Bot"
    if steamid_upper.startswith('STEAM_'):
        return "Steam"
    if steamid != "Unknown" and steamid_upper != "BOT":
        return "No Steam"
    
    return "Unknown"
def merge_players(a2s_players, rcon_players):
    """Merge A2S player data (scores, times) with RCON player data (SteamIDs)"""
    merged_players = []
    
    print("=== MERGING PLAYER DATA ===")
    print(f"A2S players: {len(a2s_players)}")
    print(f"RCON players: {len(rcon_players)}")
    if rcon_players:
        for rcon_player in rcon_players:
            name = rcon_player['name']
            steamid = rcon_player['steamid']
            country = rcon_player.get('country', 'Unknown')
            a2s_match = None
            for a2s_player in a2s_players:
                if (a2s_player.name == name or 
                    a2s_player.name.replace(' ', '') == name.replace(' ', '') or
                    name in a2s_player.name or a2s_player.name in name):
                    a2s_match = a2s_player
                    break
            
            if a2s_match:
                score = a2s_match.score
                duration = a2s_match.duration
                print(f"Merged: '{name}' - Score: {score}, SteamID: '{steamid}', Country: '{country}'")
            else:
                score = rcon_player.get('score', 0)
                duration = rcon_player.get('duration', 0)
                print(f"RCON Only: '{name}' - SteamID: '{steamid}', Country: '{country}'")
            
            merged_players.append({
                'name': name,
                'steamid': steamid,
                'country': country,
                'score': score,
                'duration': duration
            })
        for a2s_player in a2s_players:
            if not any(p['name'] == a2s_player.name for p in merged_players):
                found = False
                for merged_player in merged_players:
                    if (a2s_player.name == merged_player['name'] or 
                        a2s_player.name.replace(' ', '') == merged_player['name'].replace(' ', '') or
                        a2s_player.name in merged_player['name'] or merged_player['name'] in a2s_player.name):
                        found = True
                        break
                
                if not found:
                    print(f"A2S Only (missing from RCON): '{a2s_player.name}'")
                    merged_players.append({
                        'name': a2s_player.name,
                        'steamid': 'Unknown',
                        'country': 'Unknown',
                        'score': a2s_player.score,
                        'duration': a2s_player.duration
                    })
    else:
        for a2s_player in a2s_players:
            merged_players.append({
                'name': a2s_player.name,
                'steamid': 'Unknown',
                'country': 'Unknown',
                'score': a2s_player.score,
                'duration': a2s_player.duration
            })
    print(f"Total merged players: {len(merged_players)}")
    return merged_players
@app.route("/status")
def status():
    ip = request.args.get("ip")
    port = request.args.get("port")
    rcon_password = request.args.get("rcon_password", "")
    if not ip or not port:
        return jsonify({"error": "IP and port required"}), 400
    key = f"{ip}:{port}"
    now = time.time()
    if rcon_password and key in CACHE:
        del CACHE[key]
    
    if key in CACHE and now - CACHE[key]['timestamp'] < CACHE_EXPIRY:
        cached_data = CACHE[key]['data'].copy()
        cached_data['cached'] = True
        cached_data['cache_time'] = time.strftime('%H:%M:%S', time.localtime(CACHE[key]['timestamp']))
        return jsonify(cached_data)
    try:
        port = int(port)
        addr = (ip, port)
        info = a2s.info(addr)
        a2s_players = []
        try:
            a2s_players = a2s.players(addr)
            print(f"Found {len(a2s_players)} players via A2S")
            for p in a2s_players:
                print(f"A2S Player: '{p.name}' - Score: {p.score} - Time: {p.duration}s")
        except Exception as e:
            print(f"A2S players query failed: {e}")
        
        data = {
            "server_name": info.server_name,
            "map": info.map_name,
            "game": info.game,
            "player_count": info.player_count,
            "max_players": info.max_players,
            "players": []
        }
        rcon_players = []
        if rcon_password:
            print("Using RCON password to get player data...")
            rcon_players = get_all_players(ip, port, rcon_password)
            print(f"RCON returned {len(rcon_players)} players")
        else:
            print("No RCON password provided")
        all_players = merge_players(a2s_players, rcon_players)
        processed_players = []
        for player_data in all_players:
            name = player_data['name']
            steamid = player_data['steamid']
            country = player_data.get('country', 'Unknown')
            score = player_data['score']
            duration = player_data['duration']
            player_type = get_player_type(name, steamid)
            is_steam = False
            steam64 = None
            steam_profile = None
            if player_type == "Steam" and steamid.startswith('STEAM_'):
                is_steam = True
                steam64 = steamid_to_steam64(steamid)
                if steam64:
                    steam_profile = f"https://steamcommunity.com/profiles/{steam64}"
            player = {
                "name": name,
                "score": score,
                "time": format_playtime(duration),
                "time_seconds": duration,
                "steamid": steamid,
                'country': country,
                "steam": is_steam,
                "steam64": steam64,
                "steam_profile": steam_profile,
                "player_type": player_type
            }
            processed_players.append(player)
            print(f"Final: '{name}' - Type: {player_type} - SteamID: '{steamid}' - Country: '{country}' - Score: {score}")
        processed_players.sort(key=lambda x: (-x['score'], -x['time_seconds']))
        for i, player in enumerate(processed_players):
            player['id'] = i + 1
        data["players"] = processed_players
        CACHE[key] = {"timestamp": now, "data": data}
        return jsonify(data)
    except Exception as e:
        print(f"Server query error: {e}")
        if key in CACHE:
            cached_data = CACHE[key]['data'].copy()
            cached_data['cached'] = True
            cached_data['cache_time'] = time.strftime('%H:%M:%S', time.localtime(CACHE[key]['timestamp']))
            return jsonify(cached_data)
        return jsonify({"error": "Connection failed. Server may be offline or unreachable."}), 500
if __name__ == "__main__":
    app.run(debug=True, port=5000)