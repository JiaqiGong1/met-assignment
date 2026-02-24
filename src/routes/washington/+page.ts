import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch }) => {
	const url = 'https://collectionapi.metmuseum.org/public/collection/v1/objects/11417';
	const res = await fetch(url);

	if (!res.ok) {
		throw new Error('Response failed!');
	}

	return await res.json();
};
