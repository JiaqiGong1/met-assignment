<script lang="ts">
	let searchTerm = '';
	let objectIDs: number[] = [];
	let searched = false;

	async function search() {
		searched = true;
		objectIDs = [];

		const url =
			'https://collectionapi.metmuseum.org/public/collection/v1/search?q=' +
			encodeURIComponent(searchTerm);

		const res = await fetch(url);
		if (!res.ok) throw new Error('Search failed');
// <ai help: Used modern JS syntax (?. and ??) for handling undefined API results.>
		const data = await res.json();
		objectIDs = data.objectIDs?.slice(0, 10) ?? [];
	}

	async function getObjectData(id: number) {
		const url = `https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`;
		const res = await fetch(url);
		if (!res.ok) throw new Error('Object fetch failed');
		return await res.json();
	}
</script>

<section style="display:grid; gap:30px;">


	<img
		src="/met.jpg"
		alt="Met Museum"
		style="width:100%; max-height:400px; object-fit:cover; border-radius:10px;"
	/>

	<div>
		<h2 style="font-size:32px; margin-bottom:10px;">
			Welcome to the Met Inventory Info Website
		</h2>

		<p>
			This website displays information on two artworks at the Metropolitan Museum of Art:
		</p>

		<ol>
			<li>Wheat Field with Cypresses by Vincent van Gogh</li>
			<li>Washington Crossing the Delaware by Emanuel Leutze</li>
		</ol>

		<p>
			You can learn about the artist, medium, dimensions, and location of the artworks,
			and check out more information about them on the official Met website.
			Enjoy the exploration!
		</p>
	</div>


	<div style="max-width:600px; display:grid; gap:10px;">
		<input
			placeholder="Search for artworks by keyword (limit 10) ..."
			bind:value={searchTerm}
			style="padding:10px; border-radius:8px; border:1px solid #ccc;"
		/>

		<button
			on:click={search}
			style="width:120px; padding:10px; background:#2563eb; color:white; border:none; border-radius:8px;"
		>
			Search
		</button>

		{#if searched && objectIDs.length === 0}
			<p>No results found. Try searching for "sunflower" or "monet".</p>
		{/if}
		

		<!-- <ai help: Used Svelte {#await} block to handle async API calls in the template.> -->
		<ul style="list-style:none; padding:0; margin:0; display:grid; gap:6px;">
			{#each objectIDs as id}
				{#await getObjectData(id)}
					<li>Loading...</li>
				{:then obj}
					<li>
						<a href={`/${id}`}>{obj.title}</a>
					</li>
				{:catch}
					<li>Error</li>
				{/await}
			{/each}
		</ul>
	</div>

</section>
