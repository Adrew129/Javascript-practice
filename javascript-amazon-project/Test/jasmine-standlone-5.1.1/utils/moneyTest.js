import {formatCurrency} from'../../../script/utils/money.js';

describe('test suite :formatCurrency',()=>{
            it('convert cents into dollars',()=>{
                expect(formatCurrency(2025)).toEqual('20.25');
            }
            );
            it('work with 0',()=>{
                expect(formatCurrency(0)).toEqual('0.00');
            });
            it('work with 2000.5',()=>{
                expect(formatCurrency(2000.5)).toEqual('20.01');
            })
});