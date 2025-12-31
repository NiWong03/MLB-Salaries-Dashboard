# Phillies Baseball R&D Questionnaire

## Question 1

The following Python function checks whether a string is a palindrome. 

Please explain, in 250 words or less, how you'd improve this code and why. 

We're not looking for a simple one-line rewrite here - submissions will be graded based on the clarity by which you describe what the improvements are, and also WHY they should be made. 

Code can be found in the file `valid_palindrome.py`

Explanation of improvements: 
   The original code checks whether a string is a palindrome using an approach that runs in O(n²) time. This is because it builds the reversed string by repeatedly concatenating characters to the front of a string. Since Python strings are immutable, each concatenation creates a new string, causing repeated copying and resulting in an O(n^2) time complexity. Then it checks each letter of the final string which should be the input string in reverse. It is important to note that the original code does not account for capilization. So I will assume it is not intended for cap sensitiy as well. To improve efficiency and readability, we can replace the manual reversal for loop with Python’s built-in string slicing to reverse the string, which runs in O(n) time. Instead of using a second loop to compare characters individually, we can directly compare the original string with its reversed version. These changes  eliminate unnecessary loops,and improve our final approach to 2 lines and runs in O(n) time.  and significantly reduce the time complexity of the palindrome check.



## Question 2
In baseball, a team can provide a departing free agent player with a qualifying offer1: a one-year contract whose monetary value is the average of the 125 highest salaries from the past season. The player is free to reject it and sign with any other team, but his new team will have to forfeit a draft pick.

Use the provided dataset to write a program or application that determines the monetary value of the upcoming qualifying offer and displays the amount along with any other relevant information or visualizations to the user. Note that while the URL and general format of the data will be consistent, the data itself can change slightly with each page load, so make sure your code pulls the data each time it is run and expect the final result to change each time.

The source code for Question 2 consists of a Flask backend (data.py) and a React frontend (located in the frontend/ directory). The backend is built with Python and Flask to fetch and parse player salary data from the provided HTML endpoint in real-time, calculating the qualifying offer as the average of the top 125 salaries and exposing this data through a RESTful API. The frontend is a single-page application developed with React and Material UI that communicates with the Flask backend to display an interactive dashboard featuring the qualifying offer amount, salary distribution visualizations, and comprehensive player statistics in an intuitive, user-friendly interface.
## Live Demo

The frontend application dashboard is deployed and accessible at:  
**[https://phillies-oa-h1bu-1he50wssp-niwong03s-projects.vercel.app/](https://phillies-oa-h1bu-1he50wssp-niwong03s-projects.vercel.app/)**

## Local Deployment

```bash
pip install -r requirements.txt
python3 data.py
```

**Frontend Setup (in a separate terminal):**
```bash
cd frontend
npm install
npm start
```
The Flask backend will run on `http://localhost:5001` and the React frontend will run on `http://localhost:3000`.
