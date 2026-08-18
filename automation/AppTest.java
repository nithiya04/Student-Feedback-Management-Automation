package tests;

import java.time.Duration;
import java.util.logging.Level;
import java.util.logging.Logger;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;

import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

public class AppTest {

    WebDriver driver;

    String websiteUrl =
            "http://127.0.0.1:5500/frontend/index.html";


    // =====================================================
    // SETUP
    // =====================================================

    @BeforeMethod
    public void setUp() {

        // Hide Selenium warning messages
        Logger.getLogger("org.openqa.selenium").setLevel(Level.OFF);
        Logger.getLogger("org.openqa.selenium.devtools").setLevel(Level.OFF);
        Logger.getLogger("org.openqa.selenium.chromium").setLevel(Level.OFF);

        System.out.println("--------------------------------");
        System.out.println("Starting browser...");
        System.out.println("--------------------------------");

        driver = new ChromeDriver();

        driver.manage().window().maximize();

        driver.manage().timeouts()
                .implicitlyWait(Duration.ofSeconds(5));

        driver.get(websiteUrl);

        System.out.println("Website opened successfully");
    }


    // =====================================================
    // TEST 1 - WEBSITE OPEN
    // =====================================================

    @Test
    public void websiteOpenTest() {

        System.out.println("Test 1: Website Open");

        String url = driver.getCurrentUrl();

        Assert.assertTrue(
                url.contains("index.html"),
                "Website did not open correctly"
        );

        System.out.println("Website Open - PASSED");
    }


    // =====================================================
    // TEST 2 - STUDENT LOGIN FORM
    // =====================================================

    @Test
    public void studentLoginFormTest() {

        System.out.println("Test 2: Student Login Form");

        WebElement email =
                driver.findElement(
                        By.xpath("//input[@type='email']")
                );

        WebElement password =
                driver.findElement(
                        By.xpath("//input[@type='password']")
                );

        Assert.assertTrue(
                email.isDisplayed(),
                "Email field is not displayed"
        );

        System.out.println("Email field - PASSED");

        Assert.assertTrue(
                password.isDisplayed(),
                "Password field is not displayed"
        );

        System.out.println("Password field - PASSED");

        System.out.println("Student Login Form - PASSED");
    }


    // =====================================================
    // TEST 3 - LOGIN BUTTON
    // =====================================================

    @Test
    public void loginButtonTest() {

        System.out.println("Test 3: Login Button");

        WebElement loginButton =
                driver.findElement(
                        By.xpath(
                                "//button[contains(" +
                                "translate(normalize-space(.)," +
                                "'ABCDEFGHIJKLMNOPQRSTUVWXYZ'," +
                                "'abcdefghijklmnopqrstuvwxyz')," +
                                "'login')]"
                        )
                );

        Assert.assertTrue(
                loginButton.isDisplayed(),
                "Login button is not displayed"
        );

        Assert.assertTrue(
                loginButton.isEnabled(),
                "Login button is disabled"
        );

        System.out.println("Login Button - PASSED");
    }


    // =====================================================
    // TEST 4 - EMAIL FIELD
    // =====================================================

    @Test
    public void emailFieldTest() {

        System.out.println("Test 4: Email Field");

        WebElement email =
                driver.findElement(
                        By.xpath("//input[@type='email']")
                );

        email.clear();

        email.sendKeys("student@gmail.com");

        String value =
                email.getAttribute("value");

        Assert.assertEquals(
                value,
                "student@gmail.com",
                "Email was not entered correctly"
        );

        System.out.println("Email Field - PASSED");
    }


    // =====================================================
    // TEST 5 - CREATE ACCOUNT
    // =====================================================

    @Test
    public void createAccountTest() {

        System.out.println("Test 5: Create Account");

        WebElement createAccount =
                driver.findElement(
                        By.xpath(
                                "//*[contains(" +
                                "translate(normalize-space(.)," +
                                "'ABCDEFGHIJKLMNOPQRSTUVWXYZ'," +
                                "'abcdefghijklmnopqrstuvwxyz')," +
                                "'create account')]"
                        )
                );

        Assert.assertTrue(
                createAccount.isDisplayed(),
                "Create Account is not displayed"
        );

        System.out.println("Create Account - PASSED");
    }


    // =====================================================
    // TEST 6 - ADMIN LOGIN OPTION
    // =====================================================

    @Test
    public void adminLoginOptionTest() {

        System.out.println("Test 6: Admin Login Option");

        WebElement admin =
                driver.findElement(
                        By.xpath(
                                "//*[normalize-space()='Admin']"
                        )
                );

        Assert.assertTrue(
                admin.isDisplayed(),
                "Admin option is not displayed"
        );

        System.out.println("Admin Login Option - PASSED");
    }


    // =====================================================
    // TEST 7 - PASSWORD FIELD
    // =====================================================

    @Test
    public void passwordFieldTest() {

        System.out.println("Test 7: Password Field");

        WebElement password =
                driver.findElement(
                        By.xpath("//input[@type='password']")
                );

        password.clear();

        password.sendKeys("test123");

        String value =
                password.getAttribute("value");

        Assert.assertEquals(
                value,
                "test123",
                "Password was not entered correctly"
        );

        Assert.assertEquals(
                password.getAttribute("type"),
                "password",
                "Password field type is incorrect"
        );

        System.out.println("Password Field - PASSED");
    }


    // =====================================================
    // TEST 8 - PAGE TITLE
    // =====================================================

    @Test
    public void pageTitleTest() {

        System.out.println("Test 8: Page Title");

        String title = driver.getTitle();

        System.out.println("Page Title: " + title);

        Assert.assertNotNull(
                title,
                "Page title is null"
        );

        Assert.assertFalse(
                title.trim().isEmpty(),
                "Page title is empty"
        );

        System.out.println("Page Title - PASSED");
    }


    // =====================================================
    // TEST 9 - WEBSITE URL
    // =====================================================

    @Test
    public void websiteUrlTest() {

        System.out.println("Test 9: Website URL");

        String url = driver.getCurrentUrl();

        System.out.println("Current URL: " + url);

        Assert.assertTrue(
                url.contains("index.html"),
                "Website URL is incorrect"
        );

        System.out.println("Website URL - PASSED");
    }


    // =====================================================
    // TEST 10 - LOGIN FORM ELEMENTS
    // =====================================================

    @Test
    public void loginFormElementsTest() {

        System.out.println("Test 10: Login Form Elements");

        WebElement email =
                driver.findElement(
                        By.xpath("//input[@type='email']")
                );

        WebElement password =
                driver.findElement(
                        By.xpath("//input[@type='password']")
                );

        WebElement loginButton =
                driver.findElement(
                        By.xpath(
                                "//button[contains(" +
                                "translate(normalize-space(.)," +
                                "'ABCDEFGHIJKLMNOPQRSTUVWXYZ'," +
                                "'abcdefghijklmnopqrstuvwxyz')," +
                                "'login')]"
                        )
                );

        Assert.assertTrue(
                email.isDisplayed(),
                "Email field is missing"
        );

        Assert.assertTrue(
                password.isDisplayed(),
                "Password field is missing"
        );

        Assert.assertTrue(
                loginButton.isDisplayed(),
                "Login button is missing"
        );

        System.out.println("Email - PASSED");
        System.out.println("Password - PASSED");
        System.out.println("Login Button - PASSED");

        System.out.println("Login Form Elements - PASSED");
    }


    // =====================================================
    // TEARDOWN
    // =====================================================

    @AfterMethod
    public void tearDown() {

        if (driver != null) {

            driver.quit();

            System.out.println("Browser closed successfully");
            System.out.println("--------------------------------");
        }
    }
}
