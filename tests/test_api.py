import uuid

import requests


def test_health_endpoint_reports_erp_service(api_base_url):
    response = requests.get(f"{api_base_url}/health", timeout=5)

    assert response.status_code == 200
    assert response.json()["status"] == "ok"
    assert response.json()["service"] == "northstar-erp-api"
    assert "timestamp" in response.json()


def test_dashboard_summary_contains_erp_metrics(api_base_url):
    response = requests.get(f"{api_base_url}/dashboard/summary", timeout=5)

    assert response.status_code == 200
    data = response.json()["data"]
    assert {"revenue", "orders", "customers", "lowStock", "revenueTrend"} <= data.keys()
    assert data["revenue"] > 0
    assert len(data["revenueTrend"]) == 12


def test_customers_can_be_listed_searched_and_created(api_base_url):
    initial = requests.get(f"{api_base_url}/customers", timeout=5)
    assert initial.status_code == 200
    assert initial.json()["total"] >= 1

    search = requests.get(f"{api_base_url}/customers", params={"search": "northstar"}, timeout=5)
    assert search.status_code == 200
    assert any("northstar" in customer["company"].lower() for customer in search.json()["data"])

    unique = uuid.uuid4().hex[:10]
    payload = {
        "name": f"API Customer {unique}",
        "email": f"{unique}@example.com",
        "company": f"QA Company {unique}",
    }
    created = requests.post(f"{api_base_url}/customers", json=payload, timeout=5)

    assert created.status_code == 201
    customer = created.json()["data"]
    assert customer["name"] == payload["name"]
    assert customer["email"] == payload["email"]
    assert customer["company"] == payload["company"]
    assert customer["id"].startswith("CUS-")

    found = requests.get(
        f"{api_base_url}/customers",
        params={"search": unique},
        timeout=5,
    )
    assert found.status_code == 200
    assert any(item["id"] == customer["id"] for item in found.json()["data"])


def test_customer_creation_requires_name_and_email(api_base_url):
    response = requests.post(
        f"{api_base_url}/customers",
        json={"name": "Incomplete customer"},
        timeout=5,
    )

    assert response.status_code == 400
    assert response.json()["error"] == "Customer name and email are required."


def test_orders_can_be_listed_and_created(api_base_url):
    initial = requests.get(f"{api_base_url}/orders", timeout=5)
    assert initial.status_code == 200
    assert initial.json()["total"] >= 1

    unique = uuid.uuid4().hex[:10]
    payload = {"customer": f"Order Customer {unique}", "total": 124.5, "items": 2}
    created = requests.post(f"{api_base_url}/orders", json=payload, timeout=5)

    assert created.status_code == 201
    order = created.json()["data"]
    assert order["customer"] == payload["customer"]
    assert order["total"] == payload["total"]
    assert order["items"] == payload["items"]
    assert order["status"] == "Processing"
    assert order["id"].startswith("ORD-")

    listed = requests.get(f"{api_base_url}/orders", timeout=5)
    assert any(item["id"] == order["id"] for item in listed.json()["data"])


def test_order_creation_rejects_missing_customer_or_nonpositive_total(api_base_url):
    no_customer = requests.post(
        f"{api_base_url}/orders",
        json={"total": 25},
        timeout=5,
    )
    nonpositive_total = requests.post(
        f"{api_base_url}/orders",
        json={"customer": "Test Customer", "total": 0},
        timeout=5,
    )

    assert no_customer.status_code == 400
    assert nonpositive_total.status_code == 400
    assert "required" in no_customer.json()["error"].lower()


def test_inventory_search_filters_products(api_base_url):
    response = requests.get(
        f"{api_base_url}/inventory",
        params={"search": "lighting"},
        timeout=5,
    )

    assert response.status_code == 200
    assert response.json()["total"] >= 1
    assert all("lighting" in item["category"].lower() for item in response.json()["data"])


def test_legacy_user_crud_and_product_echo_endpoints(api_base_url):
    unique = uuid.uuid4().hex[:10]
    created = requests.post(
        f"{api_base_url}/users",
        json={"name": f"API User {unique}", "email": f"{unique}@example.com", "role": "Editor"},
        timeout=5,
    )
    assert created.status_code == 201
    user_id = created.json()["data"]["id"]

    fetched = requests.get(f"{api_base_url}/users/{user_id}", timeout=5)
    assert fetched.status_code == 200
    assert fetched.json()["data"]["role"] == "Editor"

    deleted = requests.delete(f"{api_base_url}/users/{user_id}", timeout=5)
    assert deleted.status_code == 200
    assert requests.get(f"{api_base_url}/users/{user_id}", timeout=5).status_code == 404

    products = requests.get(f"{api_base_url}/products", timeout=5)
    assert products.status_code == 200
    assert products.json()["total"] == len(products.json()["data"])

    body = {"message": f"echo-{unique}"}
    echoed = requests.post(f"{api_base_url}/echo", json=body, timeout=5)
    assert echoed.status_code == 200
    assert echoed.json()["received"] == body
