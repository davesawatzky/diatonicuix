import { resolve, toElement } from '@diatonicuix/utils';
import { logger, mergeAssign, toCamelCase } from '../utils';
import type { LoggerItems } from '../utils/type';
import type { ComponentInstance, Options, SetupOptions } from './type';

export function defineComponent<TRefs, TProps, TState, TEmits, TExpose>(name: string, setup: (options: SetupOptions<TRefs, TProps, TState, TEmits, TExpose>) => void) {
    logger.clearCache();

    return (options: Options<TRefs, TProps, TState, TEmits> = {}): ComponentInstance<TRefs, TProps, TState, TExpose> => {
        const instance = {
            name: name || 'UnknownComponent',
            $refs: options.refs,
            $props: options.props,
            $state: options.state,
            $update: (fn: (prev: Options<TRefs, TProps, TState, TEmits>) => Options<TRefs, TProps, TState, TEmits>) => {
                const { refs, props, state, emits } = fn({
                    refs: instance.$refs,
                    props: instance.$props,
                    state: instance.$state,
                    emits: options.emits
                });

                if (refs) mergeAssign(instance.$refs!, refs);
                if (props) mergeAssign(instance.$props!, props);
                if (state) mergeAssign(instance.$state!, state);
            }
        };

        setup({
            defineRefs: (refs) => {
                const targetRefs = mergeAssign(instance.$refs!, refs, options.refs);

                return new Proxy(targetRefs, {
                    get(target, prop: string) {
                        const value = target[prop as keyof typeof target];

                        return value ? toElement(value) : undefined;
                    }
                }) as TRefs & typeof refs;
            },
            defineProps: (props) => {
                return mergeAssign(instance.$props!, props, options.props) as TProps & typeof props;
            },
            defineState: (state) => {
                if (state) {
                    mergeAssign(instance.$state!, state, options.state);
                }

                return instance.$state as TState & typeof state;
            },
            defineExpose: (expose) => {
                if (expose) {
                    mergeAssign(instance, expose);
                }

                return instance as ComponentInstance<TRefs, TProps, TState, TExpose & typeof expose>;
            },
            defineEmits: (_emits) => {
                return (event, ...args: unknown[]) => {
                    const handlers = options.emits as Record<string, ((...args: unknown[]) => void) | undefined> | undefined;
                    const handler = handlers?.[toCamelCase(event)];

                    if (handler) handler(...args);
                };
            },
            defineLogs: (logs) => {
                const definedLogs = resolve(logs) ?? {};

                Object.keys(definedLogs).forEach((key) => {
                    const logMethod = logger[key] as ((...items: LoggerItems) => void) | undefined;

                    if (logMethod && definedLogs[key as keyof typeof definedLogs]) {
                        logMethod(...(definedLogs[key as keyof typeof definedLogs] as LoggerItems));
                    }
                });

                return logger;
            }
        });

        return instance as ComponentInstance<TRefs, TProps, TState, TExpose>;
    };
}
