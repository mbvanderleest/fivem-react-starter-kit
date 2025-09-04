import { useEffect, useRef } from "react";

type NuiMessageData<T = any> = {
	action: string;
	data: T;
};

type NuiEventHandler<T> = (data: T) => void;

export function useNuiEvent<T = any>(
	action: string,
	handler: NuiEventHandler<T>
) {
	const savedHandler = useRef<NuiEventHandler<T>>(handler);

	useEffect(() => {
		savedHandler.current = handler;
	}, [handler]);

	useEffect(() => {
		function onMessage(event: MessageEvent) {
			const message = event.data as NuiMessageData<T>;
			if (message && message.action === action) {
				savedHandler.current(message.data);
			}
		}

		window.addEventListener("message", onMessage);
		return () => {
			window.removeEventListener("message", onMessage);
		};
	}, [action]);
}