import os
import uuid

from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait


BASE_URL = os.getenv("BASE_URL", "http://localhost:5173")


def test_directory_search_add_and_remove_member(driver):
    wait = WebDriverWait(driver, 10)
    driver.get(BASE_URL)
    search = driver.find_element(By.CSS_SELECTOR, '[data-testid="user-search"]')
    search.send_keys("Jordan")
    assert len(driver.find_elements(By.CSS_SELECTOR, "tbody tr[data-testid^='user-row-']")) == 1
    assert "Jordan Lee" in driver.find_element(By.TAG_NAME, "tbody").text

    search.clear()
    driver.find_element(By.CSS_SELECTOR, '[data-testid="open-add-user"]').click()
    name = f"Taylor {uuid.uuid4().hex[:6]}"
    driver.find_element(By.CSS_SELECTOR, '[data-testid="new-user-name"]').send_keys(name)
    driver.find_element(By.CSS_SELECTOR, '[data-testid="new-user-email"]').send_keys(f"{uuid.uuid4().hex}@example.com")
    driver.find_element(By.CSS_SELECTOR, '[data-testid="new-user-role"]').send_keys("Editor")
    driver.find_element(By.CSS_SELECTOR, '[data-testid="submit-user"]').click()

    wait.until(EC.text_to_be_present_in_element((By.TAG_NAME, "tbody"), name))
    added_row = driver.find_element(By.XPATH, f"//tr[.//strong[text()='{name}']]")
    added_row.find_element(By.CSS_SELECTOR, "button[aria-label^='Remove']").click()
    wait.until(EC.invisibility_of_element(added_row))
    assert name not in driver.find_element(By.TAG_NAME, "tbody").text


def test_redux_and_context_controls(driver):
    wait = WebDriverWait(driver, 5)
    driver.get(BASE_URL)
    count = driver.find_element(By.CSS_SELECTOR, '[data-testid="cart-count"]')
    driver.find_element(By.CSS_SELECTOR, '[data-testid="add-cart-item"]').click()
    assert count.text == "1"
    driver.find_element(By.CSS_SELECTOR, '[data-testid="clear-cart"]').click()
    assert count.text == "0"

    driver.find_element(By.CSS_SELECTOR, '[data-testid="nav-state-management"]').click()
    driver.find_element(By.CSS_SELECTOR, '[data-testid="run-context-workflow"]').click()
    wait.until(EC.text_to_be_present_in_element((By.CSS_SELECTOR, ".context-demo"), "1 successful run"))


def test_api_explorer_sends_request_to_backend(driver):
    wait = WebDriverWait(driver, 10)
    driver.get(BASE_URL)
    driver.find_element(By.CSS_SELECTOR, '[data-testid="nav-api-explorer"]').click()
    driver.find_element(By.CSS_SELECTOR, '[data-testid="endpoint-get-health"]').click()
    driver.find_element(By.CSS_SELECTOR, '[data-testid="send-api-request"]').click()
    response = wait.until(EC.visibility_of_element_located((By.CSS_SELECTOR, '[data-testid="api-response"]')))
    assert '"service": "orbit-qa-api"' in response.text
    assert driver.find_element(By.CSS_SELECTOR, ".response-status").text == "200 OK"
