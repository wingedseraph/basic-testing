import axios from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('axios');
jest.mock('lodash', () => ({
  ...jest.requireActual('lodash'),
  throttle: jest.fn((fn) => fn),
}));

describe('throttledGetDataFromApi', () => {
  const response = 'all good';
  const baseURL = 'https://jsonplaceholder.typicode.com';
  const url = 'example.com';

  test('should create instance with provided base url', async () => {
    const get = jest.fn().mockResolvedValue({ data: response });
    const mock = jest.fn().mockReturnValue({
      get,
      baseURL,
    });
    (axios.create as jest.Mock).mockImplementation(mock);

    await throttledGetDataFromApi(url);

    expect(mock).toHaveBeenCalledWith({ baseURL });

    get.mockClear();
    mock.mockClear();
  });

  test('should perform request to correct provided url', async () => {
    const get = jest.fn().mockResolvedValue({ data: response });
    const create = jest.fn().mockReturnValue({
      get,
      baseURL,
    });
    (axios.create as jest.Mock).mockImplementation(create);

    await throttledGetDataFromApi(url);

    expect(get).toHaveBeenCalledWith(url);

    get.mockClear();
    create.mockClear();
  });

  test('should return response data', async () => {
    const get = jest.fn().mockResolvedValue({ data: response });
    const create = jest.fn().mockReturnValue({
      get,
      baseURL,
    });
    (axios.create as jest.Mock).mockImplementation(create);

    const result = await throttledGetDataFromApi(url);

    expect(result).toEqual(response);

    get.mockClear();
    create.mockClear();
  });
});
