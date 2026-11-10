import { it, expect,describe } from "vitest";
import { formatMoney } from "./money";


describe('Format Money functioin', () => {
    
    it('format 1999 cents as $19.99 ', () => {
        expect(formatMoney(1999)).toBe('$19.99');
    });
    
    it('Desplay 2 decimals', () => {
        expect(formatMoney(100)).toBe('$1.00');
        expect(formatMoney(4090)).toBe('$40.90');
    });
});

