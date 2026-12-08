import os

import pytest
from selenium import webdriver
from selenium.webdriver.chrome.options import Options


@pytest.fixture
def driver():
    options = Options()
    if os.getenv("HEADLESS", "1") != "0":
        options.add_argument("--headless=new")
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    browser = webdriver.Chrome(options=options)
    browser.set_window_size(1440, 1000)
    try:
        yield browser
    finally:
        browser.quit()


@pytest.fixture
def base_url():
    return os.getenv("BASE_URL", "http://localhost:5173").rstrip("/")


@pytest.fixture
def api_base_url():
    return os.getenv("API_BASE_URL", "http://localhost:3001/api").rstrip("/")
