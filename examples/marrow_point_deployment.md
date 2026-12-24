# Deploy Marrow Point websites to real domain names

Update the targeted host names for each site at the top of the script [`examples/build_marrow_point_deployment.mjs`](build_marrow_point_deployment.mjs).

From the repository root, build the three static site roots into a new directory
using Node.js 22 or newer.

```shell
node examples/build_marrow_point_deployment.mjs ./marrow-point-deploy
```

`marrow-point-deploy` now contains a copy of each website with the updated host names.
Publish the contents of each output folder at the root of its matching HTTPS
subdomain. Include `.well-known/` when uploading the files.

| Output folder and HTTPS host | Agent network path |
| --- | --- |
| `pizza.wwaw.org` | `/little_oven_pizza` |
| `guesthouse.wwaw.org` | `/tidewhistle_guesthouse` |
| `harbor.wwaw.org` | `/marrow_point_harbor_tours` |

The build rewrites the page links, partner URLs, and exact bridge caller origins
for the three hosts. It includes `_headers` rules for CORS on public agent files
and the sandbox worker's CSP. For hosts that need header configuration elsewhere,
apply those same rules there. Keep `bridge/action-bridge.html` frameable by both
partners and preserve the opener relationship for confirmation popups across the
subdomains. If you set a page CSP, include both partners in `connect-src` and
`frame-src`, and include the LLM router in `connect-src`.

After publishing, run the partner checker once for each caller and partner pair.
For example, this checks whether the guesthouse can discover and load the pizza
network and its bridge.

```shell
node skills/agentify-website/scripts/check_partner.mjs https://pizza.wwaw.org/little_oven_pizza --origin https://guesthouse.wwaw.org
```

With a model key in each site's assistant, try asking about the two other sites
and accepting the consent cards. From the guesthouse, also try opening a pizza
order and a harbor booking to check their confirmation windows.
