from flask import Flask, request, jsonify
import json
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Recursive function to search for the folder name
def find_folder_by_name(data, target):
    if isinstance(data, dict):
        for key, value in data.items():
            if key.lower() == target.lower() and isinstance(value, dict):
                return value  # Found the folder
            result = find_folder_by_name(value, target)
            if result:
                return result
    return None

@app.route('/showfile', methods=['POST'])
def show_file():
    foldername = request.args.get('foldername')
    if not foldername:
        return jsonify({"error": "Missing foldername"}), 400

    with open('filesystem.json', 'r') as f:
        file_content = json.load(f)

    result = find_folder_by_name(file_content, foldername)

    if result is None:
        return jsonify({"error": "Folder not found"}), 404

    return jsonify(result)


if __name__ == '__main__':
    app.run(debug=True)
