document.addEventListener('DOMContentLoaded', () => {
	// Optional: fetch public repos for Dhruv and list them under Projects (if desired)
	const githubUser = 'dhruvagarwal086';
	const projectsSection = document.getElementById('projects');

	if (!projectsSection) return;

	async function loadRepos() {
		try {
			const res = await fetch(`https://api.github.com/users/${githubUser}/repos?per_page=6&sort=updated`);
			if (!res.ok) return;
			const repos = await res.json();
			if (!Array.isArray(repos) || repos.length === 0) return;

			// Append a simple repo list at the bottom of projects
			const list = document.createElement('div');
			list.className = 'card';
			const title = document.createElement('h4');
			title.textContent = 'Other Public Repos';
			list.appendChild(title);

			const ul = document.createElement('ul');
			repos.forEach(r => {
				const li = document.createElement('li');
				const a = document.createElement('a');
				a.href = r.html_url; a.target = '_blank'; a.textContent = r.name + (r.description ? ` — ${r.description}` : '');
				li.appendChild(a);
				ul.appendChild(li);
			});
			list.appendChild(ul);
			projectsSection.appendChild(list);
		} catch (e) {
			// silent fail
		}
	}

	loadRepos();
});
