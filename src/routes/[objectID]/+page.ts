import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, params }) => {
	const url = `https://collectionapi.metmuseum.org/public/collection/v1/objects/${params.objectID}`;

	const res = await fetch(url);
	if (!res.ok) {
		throw new Error(`Response failed: ${res.status}`);
	}

	return await res.json();
};
