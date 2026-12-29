/* 
 *  Copyright (c) 2025 Original Author(s), PhonePe India Pvt. Ltd.
 *
 *  Licensed under the Apache License, Version 2.0 (the "License");
 *  you may not use this file except in compliance with the License.
 *  You may obtain a copy of the License at
 *
 *  http://www.apache.org/licenses/LICENSE-2.0
 *
 *  Unless required by applicable law or agreed to in writing, software
 *  distributed under the License is distributed on an "AS IS" BASIS,
 *  WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 *  See the License for the specific language governing permissions and
 *  limitations under the License.
 */

import { CommonUtils } from '../src/common/CommonUtils';

describe('CommonUtils.isCallbackValid', () => {
  const username = 'MERCHANTUAT';
  const password = 'MERCHANTSECRET';
  const validAuthorization = CommonUtils.calculateSha256({ username, password });

  it('accepts the matching authorization header', () => {
    expect(CommonUtils.isCallbackValid(username, password, validAuthorization)).toBe(true);
  });

  it('rejects a different header', () => {
    expect(CommonUtils.isCallbackValid(username, password, '0'.repeat(64))).toBe(false);
  });

  it('rejects a header built from other credentials', () => {
    const other = CommonUtils.calculateSha256({ username, password: 'other' });
    expect(CommonUtils.isCallbackValid(username, password, other)).toBe(false);
  });

  it('rejects empty, short and missing headers without throwing', () => {
    expect(CommonUtils.isCallbackValid(username, password, '')).toBe(false);
    expect(CommonUtils.isCallbackValid(username, password, 'abc')).toBe(false);
    expect(CommonUtils.isCallbackValid(username, password, undefined as unknown as string)).toBe(false);
  });

  it('compares in constant time', () => {
    const spy = jest.spyOn(require('crypto'), 'timingSafeEqual');
    CommonUtils.isCallbackValid(username, password, validAuthorization);
    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });
});
