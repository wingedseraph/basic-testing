import { mockOne, mockTwo, mockThree, unmockedFunction } from './index';

jest.mock('./index', () => {
  const originalModule =
    jest.requireActual<typeof import('./index')>('./index');

  return {
    __esModule: true,
    ...originalModule,
    mockOne: jest.fn(),
    mockTwo: jest.fn(),
    mockThree: jest.fn(),
  };
});

describe('partial mocking', () => {
  afterAll(() => {
    jest.unmock('./index');
  });

  test('mockOne, mockTwo, mockThree should not log into console', () => {
    const logged = jest.spyOn(console, 'log');

    mockOne();
    mockTwo();
    mockThree();

    expect(logged).not.toHaveBeenCalled();
  });

  test('unmockedFunction should log into console', async () => {
    const logged = jest.spyOn(console, 'log');
    unmockedFunction();

    expect(logged).toHaveBeenCalledTimes(1);
    expect(logged).toHaveBeenCalledWith('I am not mocked');
  });
});
