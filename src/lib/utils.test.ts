import { expect, test } from 'vitest'
import { cn } from './utils'

test('cn merges tailwind classes correctly', () => {
    expect(cn("bg-red-500", "bg-blue-500")).toBe("bg-blue-500")
    expect(cn("px-2 py-1", "p-4")).toBe("px-2 py-1 p-4")
    expect(cn("text-red-500", null, undefined, "text-blue-500")).toBe("text-blue-500")
})
