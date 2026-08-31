
Feature: Cross Browser testing


    @method1
    Scenario: Verify playwright method in Chrome
        Given I launching the Browser
        Then  I am launching the test automation practice application
        Then  I verify playwright methods part4
        And  I close the browser

    @method1
    Scenario: Verify playwright method in firefox
        Given I launching the Browser in firefox
        Then  I am launching the test automation practice application
        Then  I verify playwright methods part4
        And  I close the browser


    @method1
    Scenario: Verify playwright method in safari
        Given I launching the Browser in safari
        Then  I am launching the test automation practice application
        Then  I verify playwright methods part4
        And  I close the browser


    @method1
    Scenario: Verify playwright method in headless browser
        Given I launching the Browser in headless browser
        Then  I am launching the test automation practice application
        Then  I verify playwright methods part4
        And  I close the browser

