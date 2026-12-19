import type { ComponentInstance, Options } from '../core/type';

export interface ListboxRefs<TRef = any> {
    element?: TRef;
    list?: TRef;
    firstHiddenFocusable?: TRef;
    lastHiddenFocusable?: TRef;
}

export interface ListboxProps<TOption = any> {
    id?: string;
    options?: TOption[];
    optionKey?: string;
    optionLabel?: string;
    optionValue?: string;
    optionDisabled?: string;
    optionGroupLabel?: string;
    optionGroupChildren?: string;
    disabled?: boolean;
    locale?: string;
    selectionMode?: 'single' | 'multiple' | undefined;
    selectionType?: 'checkbox' | 'checkmark' | 'radio' | undefined;
    metaKeySelection?: boolean;
    autoOptionFocus?: boolean;
    selectOnFocus?: boolean;
    focusOnHover?: boolean;
}

type Selection<TValue> = TValue | TValue[] | null | undefined;

export interface ListboxState<TValue = any> {
    value?: Selection<TValue>;
    focused?: boolean;
    focusedOptionIndex?: number;
}

export interface ListboxEmits<TValue = any> {
    valueChange?: (value: Selection<TValue>) => void;
    focusedChange?: (focused: boolean) => void;
    focusedOptionIndexChange?: (index: number) => void;
}

export interface ListboxExpose<TOption = any, TValue = any> {
    getOptions?: () => TOption[];
    getOptionId?: (index: number) => string;
    getOptionLabel?: (option: TOption) => string | null;
    getOptionValue?: (option: TOption) => TValue | null | undefined;
    isOptionDisabled?: (option: TOption) => boolean;
    isOptionGroup?: (option: TOption) => boolean;
    getOptionGroupLabel?: (optionGroup: TOption) => string | null;
    getOptionGroupChildren?: (optionGroup: TOption) => TOption[] | null;
    getFocusedOptionId?: () => string | null;
    getAriaSetSize?: () => number;
    getAriaPosInset?: (index: number) => number;
    onFirstHiddenFocus?: (event: FocusEvent) => void;
    onLastHiddenFocus?: (event: FocusEvent) => void;
    onFocusOut?: (event: FocusEvent) => void;
    onListFocus?: () => void;
    onListBlur?: (event: FocusEvent) => void;
    onListKeyDown?: (event: KeyboardEvent) => void;
    onOptionSelect?: (event: MouseEvent | KeyboardEvent, option: TOption, index?: number) => void;
    onOptionMouseDown?: (event: MouseEvent, index: number) => void;
    onOptionMouseMove?: (event: MouseEvent, index: number) => void;
    onOptionTouchEnd?: (event: TouchEvent, index: number) => void;
    onFilterChange?: (event: Event) => void;
    onFilterBlur?: (event: FocusEvent) => void;
    onFilterKeyDown?: (event: KeyboardEvent) => void;
    isOptionMatched?: (option: TOption, searchValue: string) => boolean;
    isValidOption?: (option: TOption) => boolean;
    isValidSelectedOption?: (option: TOption) => boolean;
    isSelected?: (option: TOption) => boolean;
    changeFocusedOptionIndex?: (event: MouseEvent | KeyboardEvent, index: number) => void;
    scrollInView?: (index: number) => void;
    updateModel?: (event: MouseEvent | KeyboardEvent, value: Selection<TValue>) => void;
    equalityKey?: () => string | undefined;
    hasValue?: () => boolean;
}

export type ListboxOptions<TOption = any, TValue = any, TRef = any> = Options<ListboxRefs<TRef>, ListboxProps<TOption>, ListboxState<TValue>, ListboxEmits<TValue>>;

export type ListboxInstance<TOption = any, TValue = any, TRef = any> = ComponentInstance<ListboxRefs<TRef>, ListboxProps<TOption>, ListboxState<TValue>, ListboxExpose<TOption, TValue>>;
