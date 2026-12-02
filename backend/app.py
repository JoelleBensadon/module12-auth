import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_jwt_extended import (
    JWTManager, create_access_token,
    jwt_required, get_jwt
)

app = Flask(__name__)
CORS(app)

app.config["JWT_SECRET_KEY"] = os.environ.get(
    "JWT_SECRET_KEY", "local-development-key"
)

jwt = JWTManager(app)

users = {
    "student": {
        "password": "password",
        "role": "student",
        "name": "Student User"
    },
    "admin": {
        "password": "password",
        "role": "admin",
        "name": "Admin User"
    }
}


@app.route("/")
def home():
    return jsonify({"message": "Authentication API is running"})


@app.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    username = data.get("username")
    password = data.get("password")

    user = users.get(username)

    if not user or user["password"] != password:
        return jsonify({"message": "Invalid credentials"}), 401

    token = create_access_token(
        identity=username,
        additional_claims={
            "role": user["role"],
            "name": user["name"]
        }
    )

    return jsonify({
        "token": token,
        "role": user["role"],
        "name": user["name"]
    })


@app.route("/profile")
@jwt_required()
def profile():
    claims = get_jwt()

    return jsonify({
        "name": claims["name"],
        "role": claims["role"]
    })


@app.route("/admin")
@jwt_required()
def admin():
    if get_jwt()["role"] != "admin":
        return jsonify({"message": "Access denied"}), 403

    return jsonify({"message": "Welcome to the Admin Panel"})


if __name__ == "__main__":
    app.run(debug=True)