import { expect, expectTypeOf, test } from 'vite-plus/test';
import { createListbox, type ListboxInstance, type ListboxOptions } from './index';

test('preserves the option and selection types supplied to a listbox', () => {
    type Option = { id: number; label: string };
    const option = { id: 1, label: 'One' };
    const listbox = createListbox<Option, number>({
        refs: {},
        props: { options: [option], optionValue: 'id' },
        state: { value: option.id }
    });

    expectTypeOf(listbox.getOptions?.()).toEqualTypeOf<Option[] | undefined>();
    expectTypeOf(listbox.$state.value).toEqualTypeOf<number | number[] | null | undefined>();
    expect(listbox.getOptionValue?.(option)).toBe(1);
});

test('preserves the untyped factory signature for existing consumers', () => {
    expectTypeOf<Parameters<typeof createListbox>[0]>().toEqualTypeOf<ListboxOptions | undefined>();
    expectTypeOf<ReturnType<typeof createListbox>>().toEqualTypeOf<ListboxInstance>();

    const listbox = createListbox({ refs: {}, props: {}, state: { value: { id: 1 } } });

    expectTypeOf(listbox.$state.value.id).toBeAny();
    expect(listbox.$state.value.id).toBe(1);
});
