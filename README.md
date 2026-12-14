# paxfamily.social

Deployment configuration and brands of [paxfamily.social](https://paxfamily.social), the network of
the PAX Family around the [PAX World Peace Festival](https://pax.family), built on
[ocelot.social](https://github.com/Ocelot-Social-Community/Ocelot-Social).

## Brands

Every folder under `brandings/` is one brand. The images bake all of them, so the network can switch
between them in the admin area (`activeBranding`) or combine them per bucket (`brandingComposition`)
without a rebuild.

| Brand | Contents |
| --- | --- |
| `brandings/paxfamily/` | **Active** (`OCELOT_ACTIVE_BRANDING=paxfamily`). Style of the first pax.family website (violet header, white dove) plus the network's identity: name, description, organisation, links. |
| `brandings/pax-cream/` | Style only (`theme` + `logos`) of the current pax.family website: cream header, violet logo. Meant to be composed with the identity of `paxfamily`: `{"theme": "pax-cream", "logos": "pax-cream"}`. |

The network's look sits in `paxfamily` itself, not in a composition, because a composition is only an
admin setting in the database today: the deployment cannot preset it, a reseed loses it, and the
maintenance page does not follow it
([ocelot.social#11415](https://github.com/Ocelot-Social-Community/Ocelot-Social/issues/11415)). Once
that is solved, the first website's look can become a style-only brand of its own again.

Which brand the network renders is deployment configuration, not part of the images:
`OCELOT_ACTIVE_BRANDING` (set for backend, webapp and maintenance in `docker-compose.yml` and
`helmfile/`), until an admin picks another one. The maintenance page is static, so the image holds
one page per brand and serves the one `OCELOT_ACTIVE_BRANDING` names — an admin's choice does not
reach it. `middlewares/` and `data/` are compiled into the backend image, so at most one brand may
ship them.

Each brand's CSS is split in three: `assets/css/tokens.css` holds framework tokens only (colours,
fonts), `fonts.css` the Gantari font, `branding.css` the rules and the brand's own variables. With
ocelot.social 3.23 `tokens.css` moves from `assets.css` to `assets.tokens`, whose check fails the
build on a token the framework renamed or removed; 3.22 does not know that field and fails on it.

Build a brand archive locally: `npm run build` inside its folder (writes `dist/`, git-ignored).

## Deployment

`OCELOT_VERSION` in `.env` selects the ocelot.social release the brand images are built on (its
`-build` and `-base` images). The charts are taken from the same release: raise
`flux/staging/ocelot-chart.yaml` (`ref.tag`) and `helmfile/helmfile.yaml.gotmpl` (`?ref=`) together
with it. The workflow appends `.env` to `$GITHUB_ENV`, so it holds plain `KEY=value` lines only, no
comments.

### Staging: Flux

Staging (`paxfamily.social.stage.ocelot-social.it4c.org`) is deployed by Flux on the cluster, from
`flux/staging/` ([IT4Change/flux](https://github.com/IT4Change/flux), `clusters/staging/`). Nothing
is applied by hand, and no cluster credential is on GitHub.

- **Every push** builds the images (`publish.yml`), tagged `sha-<sha7>` and, on a branch,
  `<branch>-<run number>-<sha7>`, also when it only touches `flux/` or `helmfile/`. On master the
  job `roll-out-staging` then commits that tag into `flux/staging/`, tags the images with that tag
  commit's `sha-<sha7>` as well, and tells Flux, which rolls it out. So every commit of master has
  its images. Pull before you push: those commits are the workflow's.
- **A change under `flux/`** (values, manifests) is rolled out by Flux as it is, and then once more
  with the images its push built (same content, new tag).
- **A new ocelot.social release**: raise `OCELOT_VERSION` (and the chart refs, see above) and push.
  To rebuild on moving ocelot.social tags without a commit here: Actions → publish → Run workflow.
  That build gets a higher run number and is rolled out the same way.
- **Reseeding** (wipes the database): once, by listing `reseed.yaml` in
  `flux/staging/kustomization.yaml` and pushing; again, by raising the number in its name. On a
  schedule: `suspend: false` in `flux/staging/seed.yaml`. Right now, with cluster access:
  `scripts/reseed.sh` (`--help`), which runs a Job off the suspended CronJob and follows its log.
  Only an instance whose backend says `DB_WIPE_ALLOWED: "true"` is wiped: staging
  (`flux/staging/ocelot.yaml`, helmfile `default`). Production says `"false"`, the jobs check it
  before they wipe and never set it themselves, and `scripts/reseed.sh` refuses any namespace with
  `production` in it before it asks the cluster anything.
- **Secrets** for staging are `flux/staging/*.sops.yaml`, encrypted to the team and the staging
  cluster (`.sops.yaml`). `values.sops.yaml` holds the chart's `secrets.*`.
- **Webhook**: after the tag commit, `publish.yml` tells Flux to look now, if the repo secrets
  `FLUX_WEBHOOK_URL` and `FLUX_WEBHOOK_TOKEN` are set (`flux/staging/receiver.yaml`). Without them
  Flux finds the commit within a minute. The cluster holds no credential for GitHub: the repo is
  public and Flux only reads it.

`helmfile -e default` must not be applied any more: Flux owns the staging releases now and would
undo it.

### Production: helmfile

`helmfile -e production apply`, by hand, from a checkout of master that is pushed and built.

- **Domains**: `paxfamily.social` is the network. `www.paxfamily.social`, `frieden.social` and
  `www.frieden.social` redirect to it (`REDIRECT_DOMAINS` in
  `helmfile/environments/production.yaml.gotmpl`), each with a certificate of its own. DNS of all
  four has to point at the cluster's ingress before the apply, or Let's Encrypt fails.
- **Image tag**: `helmfile/scripts/branded_image_tag.sh` gives `sha-<sha7>` of HEAD, which every
  pushed commit has once its `publish` run is done. `IMAGE_TAG=…` overrides it.
- **Secrets**: `helmfile/environments/production.secrets.yaml`, sops-encrypted like the staging ones.
- **E-mail** goes out as `noreply@paxfamily.social`, which needs SPF and DKIM for that domain.
