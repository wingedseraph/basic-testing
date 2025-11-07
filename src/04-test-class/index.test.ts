import {
  getBankAccount,
  InsufficientFundsError,
  SynchronizationFailedError,
  TransferFailedError,
} from '.';
import lodash from 'lodash';

const INITIAL_BALANCE = 500;

describe('BankAccount', () => {
  test('should create account with INITIAL balance', () => {
    expect(getBankAccount(INITIAL_BALANCE).getBalance()).toEqual(
      INITIAL_BALANCE,
    );
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    const withdrawing = 600;

    expect(() => getBankAccount(INITIAL_BALANCE).withdraw(withdrawing)).toThrow(
      InsufficientFundsError,
    );
  });

  test('should throw error when transferring more than balance', () => {
    const transferring = 600;
    const currentAccount = getBankAccount(INITIAL_BALANCE);
    const anotherAccount = getBankAccount(INITIAL_BALANCE);

    expect(() => currentAccount.transfer(transferring, anotherAccount)).toThrow(
      InsufficientFundsError,
    );
  });

  test('should throw error when transferring to the same account', () => {
    const currentAccount = getBankAccount(INITIAL_BALANCE);

    expect(() =>
      currentAccount.transfer(INITIAL_BALANCE, currentAccount),
    ).toThrow(TransferFailedError);
  });

  test('should deposit money', () => {
    const deposit = 200;
    const currentAccount = getBankAccount(INITIAL_BALANCE);

    currentAccount.deposit(deposit);

    expect(currentAccount.getBalance()).toBe(INITIAL_BALANCE + deposit);
  });

  test('should withdraw money', () => {
    const withdraw = 200;
    const currentAccount = getBankAccount(INITIAL_BALANCE);

    currentAccount.withdraw(withdraw);

    expect(currentAccount.getBalance()).toBe(INITIAL_BALANCE - withdraw);
  });

  test('should transfer money', () => {
    const transfer = 200;
    const currentAccount = getBankAccount(INITIAL_BALANCE);
    const anotherAccount = getBankAccount(INITIAL_BALANCE);
    currentAccount.transfer(transfer, anotherAccount);

    expect(anotherAccount.getBalance()).toBe(INITIAL_BALANCE + transfer);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    const currentAccount = getBankAccount(INITIAL_BALANCE);
    const randomReturnValue = 50;
    lodash.random = jest.fn().mockReturnValue(randomReturnValue);
    const balance = await currentAccount.fetchBalance();

    expect(typeof balance).toBe('number');
    expect(balance).toBe(randomReturnValue);
  });

  test('should set new balance if fetchBalance returned number', async () => {
    const currentAccount = getBankAccount(INITIAL_BALANCE);
    const newBalance = 150;
    currentAccount.fetchBalance = jest.fn().mockReturnValue(newBalance);

    await currentAccount.synchronizeBalance();
    const balance = currentAccount.getBalance();

    expect(balance).toEqual(newBalance);
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    const currentAccount = getBankAccount(INITIAL_BALANCE);
    const randomReturnValue = null;
    lodash.random = jest.fn().mockReturnValue(randomReturnValue);

    expect.assertions(1);
    expect(currentAccount.synchronizeBalance()).rejects.toThrow(
      SynchronizationFailedError,
    );
  });
});
