import { describe, test, mock } from "node:test"
import { processOrder } from "../app.js"
import assert from "node:assert"

describe("Order feature", () => {
    test("that it processes the order correctly", () => {
        //AAA, SPY
        const mockedProcessPayment = mock.fn((Amount) => {
            // don't call any api or No side-effects
            return { id: "123", Amount: Amount }
        })

        const expected = { id: "123", Amount: 100 }

        assert.strictEqual(mockedProcessPayment.mock.callCount(), 0)

        const result = processOrder({ Amount: 100 }, { processPayment: mockedProcessPayment })

        assert.deepStrictEqual(result, expected)
        assert.strictEqual(mockedProcessPayment.mock.callCount(), 1)

        const call = mockedProcessPayment.mock.calls[0];
        assert.deepStrictEqual(call.arguments, [100]) // it assert that function call had this argument


    })

})