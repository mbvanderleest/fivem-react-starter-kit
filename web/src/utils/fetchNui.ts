const isBrowser = (): boolean => typeof (window as any).invokeNative !== "function";

export async function fetchNui<T = any>(
	eventName: string,
	data?: any,
	mockData?: T
): Promise<T> {
	if (isBrowser() && mockData !== undefined) {
		return Promise.resolve(mockData);
	}

	const resourceName =
		typeof (window as any).GetParentResourceName === "function"
			? (window as any).GetParentResourceName()
			: "nui-frame-app";

	const response = await fetch(`https://${resourceName}/${eventName}`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json; charset=UTF-8",
		},
		body: JSON.stringify(data ?? {}),
	});

	if (!response.ok) {
		throw new Error(`fetchNui failed: ${response.status} ${response.statusText}`);
	}

	return response.json();
}