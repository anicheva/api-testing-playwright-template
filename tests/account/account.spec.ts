import { expect, test } from '@playwright/test'
import { StatusCodes } from 'http-status-codes'
import { AccountDto } from '../dto/account-dto'

test('getting info about account should receive code 200', async ({ request }) => {
  const response = await request.get('https://shop.tl-academy.ee/api/accounts/1', {
    headers: { 'X-API-KEY': 'my-api-key' },
  })

  const responseBody = await response.json()
  const statusCode = response.status()

  console.log('response body:', responseBody)
  expect(statusCode).toBe(StatusCodes.OK)
})

test('create account with correct payload should receive code 201', async ({ request }) => {
  const responseAccount = await request.post('https://shop.tl-academy.ee/api/accounts', {
    headers: { 'X-API-KEY': 'my-api-key' },
    data: new AccountDto('Ana', 'EUR'),
  })

  const responseBody = await responseAccount.json()
  console.log('response body:', responseBody)

  const statusCode = responseAccount.status()
  const accountId = responseBody.id
  console.log('account id:', accountId)

  expect(statusCode).toBe(StatusCodes.CREATED)

  const responseDeposit = await request.post(
    `https://shop.tl-academy.ee/api/accounts/${accountId}/deposit`,
    {
      headers: { 'X-API-KEY': 'my-api-key' },
      data: { amount: 25.5 },
    },
  )

  const responseBodyDeposit = await responseDeposit.json()
  console.log('response body:', responseBodyDeposit)

  const depositStatusCode = responseDeposit.status()
  console.log('deposit status code:', depositStatusCode)
})
