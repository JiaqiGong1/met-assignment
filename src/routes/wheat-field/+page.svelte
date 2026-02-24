<script lang="ts">
	export let data: any;
</script>

<section style="display:grid; gap:10px;">
	<h2 style="font-size:40px; text-align:center; margin:0;">
		{data.title}
	</h2>

	<p><b>Medium:</b> {data.medium}</p>
	<p><b>Dimensions:</b> {data.dimensions}</p>
	<p><b>Artist Name:</b> {data.artistDisplayName}</p>
	<p><b>Artist Bio:</b> {data.artistDisplayBio}</p>
	<p><b>Department:</b> {data.department}</p>
	<p><b>Repository:</b> {data.repository}</p>

	{#if data.isPublicDomain}
		<p><b>Public Domain</b></p>
	{/if}

	{#if data.primaryImage}
		<img
			src={data.primaryImage}
			alt={data.title}
			style="max-width:520px; margin:20px auto; display:block;"
		/>
	{/if}

	{#if data.objectURL}
		<p style="text-align:center;">
			<a href={data.objectURL} target="_blank" rel="noreferrer">
				View on The Met website
			</a>
		</p>
	{/if}
</section>
