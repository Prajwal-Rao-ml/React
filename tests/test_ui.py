import uuid

import requests
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import Select, WebDriverWait


def test_dashboard_renders_live_erp_summary(driver, base_url, api_base_url):
    wait = WebDriverWait(driver, 10)
    driver.get(base_url)

    wait.until(EC.text_to_be_present_in_element((By.CSS_SELECTOR, ".erp-metric-grid"), "$128,430"))
    assert "Good morning, Alex" in driver.find_element(By.TAG_NAME, "h1").text
    latest_order_id = requests.get(f"{api_base_url}/orders", timeout=5).json()["data"][0]["id"]
    assert latest_order_id in driver.find_element(By.CSS_SELECTOR, ".orders-panel").text
    assert driver.find_element(By.CSS_SELECTOR, '[aria-label="Monthly revenue trend, January to December"]')


def test_sales_order_form_posts_to_api(driver, base_url, api_base_url):
    wait = WebDriverWait(driver, 10)
    customer_name = f"UI Order {uuid.uuid4().hex[:8]}"
    driver.get(f"{base_url}/#/sales-orders")

    driver.find_element(By.CSS_SELECTOR, '[data-testid="open-record-form"]').click()
    modal = wait.until(EC.visibility_of_element_located((By.CSS_SELECTOR, '[data-testid="erp-record-modal"]')))
    assert modal.get_attribute("role") == "dialog"
    driver.find_element(By.CSS_SELECTOR, '[data-testid="record-customer"]').send_keys(customer_name)
    driver.find_element(By.CSS_SELECTOR, '[data-testid="record-total"]').send_keys("245.75")
    driver.find_element(By.CSS_SELECTOR, '[data-testid="record-items"]').clear()
    driver.find_element(By.CSS_SELECTOR, '[data-testid="record-items"]').send_keys("3")
    driver.find_element(By.CSS_SELECTOR, '[data-testid="submit-erp-record"]').click()

    wait.until(EC.text_to_be_present_in_element((By.CSS_SELECTOR, ".erp-table tbody"), customer_name))
    created_order = next(
        order
        for order in requests.get(f"{api_base_url}/orders", timeout=5).json()["data"]
        if order["customer"] == customer_name
    )
    assert created_order["total"] == 245.75
    assert created_order["items"] == 3
    wait.until(EC.invisibility_of_element(modal))


def test_customer_form_posts_to_api_and_updates_customer_table(driver, base_url, api_base_url):
    wait = WebDriverWait(driver, 10)
    unique = uuid.uuid4().hex[:8]
    customer_name = f"UI Customer {unique}"
    email = f"{unique}@example.com"
    company = f"UI Company {unique}"
    driver.get(f"{base_url}/#/customers")

    driver.find_element(By.CSS_SELECTOR, '[data-testid="open-record-form"]').click()
    driver.find_element(By.CSS_SELECTOR, '[data-testid="record-name"]').send_keys(customer_name)
    driver.find_element(By.CSS_SELECTOR, '[data-testid="record-email"]').send_keys(email)
    driver.find_element(By.CSS_SELECTOR, '[data-testid="record-company"]').send_keys(company)
    driver.find_element(By.CSS_SELECTOR, '[data-testid="submit-erp-record"]').click()

    wait.until(EC.text_to_be_present_in_element((By.CSS_SELECTOR, ".erp-table tbody"), email))
    response = requests.get(
        f"{api_base_url}/customers",
        params={"search": unique},
        timeout=5,
    )
    assert response.status_code == 200
    assert any(customer["email"] == email for customer in response.json()["data"])


def test_customer_modal_can_be_dismissed_with_escape(driver, base_url):
    wait = WebDriverWait(driver, 10)
    driver.get(f"{base_url}/#/customers")
    driver.find_element(By.CSS_SELECTOR, '[data-testid="open-record-form"]').click()
    modal = wait.until(EC.visibility_of_element_located((By.CSS_SELECTOR, '[data-testid="erp-record-modal"]')))

    driver.find_element(By.TAG_NAME, "body").send_keys(Keys.ESCAPE)

    wait.until(EC.invisibility_of_element(modal))


def test_report_iframe_and_internal_redirect(driver, base_url):
    wait = WebDriverWait(driver, 10)
    driver.get(f"{base_url}/#/reports")
    wait.until(EC.frame_to_be_available_and_switch_to_it((By.CSS_SELECTOR, '[data-testid="report-preview-frame"]')))

    report_name = f"Automation report {uuid.uuid4().hex[:6]}"
    report_input = wait.until(EC.element_to_be_clickable((By.ID, "report-name")))
    report_input.click()
    report_input.send_keys(report_name)
    driver.find_element(By.CSS_SELECTOR, 'button[type="submit"]').click()
    wait.until(EC.text_to_be_present_in_element((By.ID, "result"), f"Preview ready: {report_name}"))

    driver.switch_to.default_content()
    driver.find_element(By.CSS_SELECTOR, '[data-testid="open-finance-report"]').click()
    wait.until(EC.url_contains("#/finance"))
    wait.until(EC.text_to_be_present_in_element((By.TAG_NAME, "h1"), "Finance"))


def test_inventory_search_filters_loaded_api_data(driver, base_url):
    wait = WebDriverWait(driver, 10)
    driver.get(f"{base_url}/#/inventory")
    wait.until(EC.text_to_be_present_in_element((By.CSS_SELECTOR, ".erp-table tbody"), "Studio desk lamp"))
    search = driver.find_element(By.CSS_SELECTOR, '[aria-label="Search inventory"]')
    search.send_keys("floor lamp")

    wait.until(EC.text_to_be_present_in_element((By.CSS_SELECTOR, ".erp-table tbody"), "Arc floor lamp"))
    rows = driver.find_elements(By.CSS_SELECTOR, ".erp-table tbody tr")
    assert len(rows) == 1
    assert "Arc floor lamp" in rows[0].text


def test_language_can_be_changed_and_is_remembered(driver, base_url):
    wait = WebDriverWait(driver, 10)
    driver.get(base_url)

    language = Select(driver.find_element(By.CSS_SELECTOR, '[data-testid="language-select"]'))
    language.select_by_value("es")

    wait.until(EC.text_to_be_present_in_element((By.TAG_NAME, "h1"), "Buenos días, Alex"))
    assert "Inventario" in driver.find_element(By.CSS_SELECTOR, '[data-testid="nav-inventory"]').text
    driver.refresh()

    wait.until(EC.text_to_be_present_in_element((By.TAG_NAME, "h1"), "Buenos días, Alex"))
    assert driver.find_element(By.CSS_SELECTOR, '[data-testid="language-select"]').get_attribute("value") == "es"


def test_theme_can_be_toggled_and_is_remembered(driver, base_url):
    driver.get(base_url)
    driver.find_element(By.CSS_SELECTOR, '[data-testid="theme-toggle"]').click()

    assert driver.execute_script("return document.documentElement.dataset.theme") == "dark"
    assert driver.execute_script("return getComputedStyle(document.body).backgroundColor") == "rgb(23, 25, 35)"
    driver.refresh()

    assert driver.execute_script("return document.documentElement.dataset.theme") == "dark"
    driver.find_element(By.CSS_SELECTOR, '[data-testid="theme-toggle"]').click()
    assert driver.execute_script("return document.documentElement.dataset.theme") == "light"


def test_document_can_be_selected_and_removed(driver, base_url, tmp_path):
    wait = WebDriverWait(driver, 10)
    document = tmp_path / "employee-handbook.pdf"
    document.write_bytes(b"%PDF-1.4 test document")
    driver.get(base_url)
    driver.find_element(By.CSS_SELECTOR, '[data-testid="upload-document-toggle"]').click()
    driver.find_element(By.CSS_SELECTOR, '[data-testid="document-file-input"]').send_keys(str(document))

    wait.until(EC.text_to_be_present_in_element((By.CSS_SELECTOR, '[aria-label="Uploaded documents"]'), document.name))
    driver.find_element(By.CSS_SELECTOR, f'[aria-label="Remove {document.name}"]').click()
    wait.until(EC.text_to_be_present_in_element((By.CSS_SELECTOR, '[aria-label="Uploaded documents"]'), "No documents selected."))


def test_document_upload_rejects_unsupported_file(driver, base_url, tmp_path):
    wait = WebDriverWait(driver, 10)
    document = tmp_path / "malware.exe"
    document.write_bytes(b"not an accepted document")
    driver.get(base_url)
    driver.find_element(By.CSS_SELECTOR, '[data-testid="upload-document-toggle"]').click()
    driver.find_element(By.CSS_SELECTOR, '[data-testid="document-file-input"]').send_keys(str(document))

    wait.until(EC.text_to_be_present_in_element((By.CSS_SELECTOR, ".toast"), "Choose a PDF"))


def test_document_upload_rejects_files_over_size_limit(driver, base_url, tmp_path):
    wait = WebDriverWait(driver, 10)
    document = tmp_path / "large-report.pdf"
    document.write_bytes(b"x" * (10 * 1024 * 1024 + 1))
    driver.get(base_url)
    driver.find_element(By.CSS_SELECTOR, '[data-testid="upload-document-toggle"]').click()
    driver.find_element(By.CSS_SELECTOR, '[data-testid="document-file-input"]').send_keys(str(document))

    wait.until(EC.text_to_be_present_in_element((By.CSS_SELECTOR, ".toast"), "Each document must be 10 MB or smaller."))
