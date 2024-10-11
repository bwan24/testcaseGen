from flask import Flask, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS

@app.route('/upload-json', methods=['POST'])
def upload_json():
    data = request.json  # This is the JSON data sent from React
    # print(data)  # Output the data to the console for verification
    return {"status": "Data received"}, 200

if __name__ == "__main__":
    app.run(debug=True)