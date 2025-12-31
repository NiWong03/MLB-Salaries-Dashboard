# prompt: In baseball, a team can provide a departing free agent player with a qualifying offer: 
# a one-year contract whose monetary value is the average of the 125 highest salaries from the 
# past season. The player is free to reject it and sign with any other team, but his new team 
# will have to forfeit a draft pick. Use the provided dataset to write a program or application 
# that determines the monetary value of the upcoming qualifying offer and displays the amount 
# along with any other relevant information or visualizations to the user. Note that while the 
# URL and general format of the data will be consistent, the data itself can change slightly 
# with each page load, so make sure your code pulls the data each time it is run and expect 
# the final result to change each time.
from flask import Flask, jsonify
from requests import get
from bs4 import BeautifulSoup
import statistics
import re

app = Flask(__name__)

try:
    from flask_cors import CORS
    CORS(app, resources={r"/api/*": {"origins": "*"}})
except ImportError:

    @app.after_request
    def after_request(response):
        response.headers.add('Access-Control-Allow-Origin', '*')
        response.headers.add('Access-Control-Allow-Headers', 'Content-Type,Authorization')
        response.headers.add('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS')
        return response


url = "https://questionnaire-148920.appspot.com/swe/data.html"

def parse_salary_data():
    response = get(url)
    soup = BeautifulSoup(response.text, 'html.parser')

    salaries = []
    players_data = []
    year = None
    
    #parse table
    table = soup.find('table')
    if table:
        rows = table.find_all('tr')[1:] #start from second row
        for row in rows:
            cols = row.find_all('td')
            try:
                name = cols[0].text.strip()
                salary_text = cols[1].text.strip().replace('$', '').replace(',', '')
                
                # Get year from first valid row
                if year is None and len(cols) > 2:
                    year = cols[2].text.strip()
                
                if name and salary_text:
                    salary = float(salary_text)
                    players_data.append({
                        'name': name,
                        'salary': salary,
                    })
            except (ValueError, IndexError):
                # Skip rows with missing data, typos, or formatting issues
                continue
    
    players_data.sort(key=lambda x: x['salary'], reverse=True)
    salaries = [player['salary'] for player in players_data]
    return salaries, players_data, year

def calculate_qualifying_offer(salaries):
    top_125 = salaries[:125]
    
    qualifying_offer = statistics.mean(top_125)
    return qualifying_offer, top_125

@app.route('/api/salary-data', methods=['GET'])
def get_salary_data():
    try:
        salaries, players_data, year = parse_salary_data()
        qualifying_offer, top_125 = calculate_qualifying_offer(salaries)
        
        # Sort players by salary for display
        players_sorted = sorted(players_data, key=lambda x: x['salary'], reverse=True)
        
        # Get statistics
        stats = {
            'total_players': len(salaries),
            'qualifying_offer': qualifying_offer,
            'top_125_salaries': top_125,
            'max_salary': max(salaries),
            'min_salary': min(salaries),
            'mean_salary': statistics.mean(salaries),
            'top_125_players': players_sorted[:125],
            'all_players': players_sorted,
            'year': year
        }
        
        return jsonify(stats)
    except Exception as e:
        return jsonify({'error': str(e)}), 500


if __name__ == '__main__':

    print(f"📍 Server will be available at: http://localhost:5001")
    app.run(debug=True, port=5001, host='0.0.0.0')