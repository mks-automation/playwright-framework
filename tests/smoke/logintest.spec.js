import {test,expect} from "../../fixture/fixture.js"
import data from "../../data/json/validcredentials.json"

test.describe("Login Test Scenarios",()=>{

    test("Login with valid credentials", async ({page,loginPage,dashboardPage})=>
    {
        await page.goto("/login")

        await loginPage.loginToApplication(data.username,data.password)

        await expect(page).not.toHaveURL("/login")

        await dashboardPage.logoutFromApplication()

        await expect(page).toHaveURL("/login")

    })

})
