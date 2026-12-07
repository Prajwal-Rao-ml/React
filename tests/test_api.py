import os
import uuid

import requests


API_BASE_URL = os.getenv("API_BASE_URL", "http://localhost:3001/api")


def test_health_endpoint():
    response = requests.get(f"{API_BASE_URL}/health", timeout=5)
    assert response.status_code == 200
    assert response.json()["service"] == "orbit-qa-api"


def test_create_read_and_delete_user():
    email = f"{uuid.uuid4().hex}@example.com"
    created = requests.post(
        f"{API_BASE_URL}/users",
        json={"name": "Selenium Practice", "email": email, "role": "Editor"},
        timeout=5,
    )
    assert created.status_code == 201
    user = created.json()["data"]
    assert user["email"] == email

    fetched = requests.get(f"{API_BASE_URL}/users/{user['id']}", timeout=5)
    assert fetched.status_code == 200
    assert fetched.json()["data"]["name"] == "Selenium Practice"

    deleted = requests.delete(f"{API_BASE_URL}/users/{user['id']}", timeout=5)
    assert deleted.status_code == 200
    assert requests.get(f"{API_BASE_URL}/users/{user['id']}", timeout=5).status_code == 404


def test_create_user_requires_name_and_email():
    response = requests.post(f"{API_BASE_URL}/users", json={"name": "Missing email"}, timeout=5)
    assert response.status_code == 400
    assert response.json()["error"] == "Name and email are required."
