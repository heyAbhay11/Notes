import { suite, test } from 'node:test'
import assert from 'node:assert'
import { greet,just } from "../app.js"

suite("greet and chill function", () => {


    test('that greet return the correct greeting ', () => {
        const expected = "Hello world"
        const actual = greet("world");

        assert.strictEqual(actual, expected)

    })

    test('that say return the correct just chill ', () => {
        const expected = "Just chill"
        const actual = just("chill");

        assert.strictEqual(actual, expected)

    })


}) 



    