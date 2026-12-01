from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/generate-profile", methods=["POST"])
def generate_profile():
    data = request.get_json()

    name = data.get("name", "").strip()
    bio = data.get("bio", "").strip()
    image = data.get("image", "").strip()

    if not name or not bio or not image:
        return jsonify({"error": "Please fill all fields"}), 400

    profile = {
        "name": name,
        "bio": bio,
        "image": image
    }

    return jsonify(profile), 200


if __name__ == "__main__":
    app.run(debug=True)