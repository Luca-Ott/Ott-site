#!/usr/bin/env bash
# Run once in Google Cloud Shell with a Google account allowed to create projects.
set -euo pipefail
state="$HOME/.ott-gsc-project-id"
if [[ ! -s "$state" ]]; then
  project="ott-gsc-$(python3 -c 'import secrets; print(secrets.token_hex(6))')"
  gcloud projects create "$project" --name="OTT Search Console" --quiet
  printf '%s\n' "$project" > "$state"
fi
project=$(cat "$state")
[[ "$project" =~ ^ott-gsc-[0-9a-f]{12}$ ]] || exit 1
number=$(gcloud projects describe "$project" --format='value(projectNumber)')
[[ "$number" =~ ^[0-9]+$ ]] || exit 1
export CLOUDSDK_CORE_PROJECT="$project"
sa="ott-index@$project.iam.gserviceaccount.com"
gcloud services enable serviceusage.googleapis.com --quiet
gcloud services enable iam.googleapis.com iamcredentials.googleapis.com sts.googleapis.com cloudresourcemanager.googleapis.com --quiet
api=$(gcloud services list --available --filter='config.title="Google Search Console API" OR config.title="Search Console API"' --format='value(config.name)' | grep -E '^(searchconsole|webmasters)\.googleapis\.com$' | head -1 || true)
gcloud services enable "${api:-searchconsole.googleapis.com}" --quiet
if ! gcloud iam service-accounts describe "$sa" >/dev/null 2>&1; then
  gcloud iam service-accounts create ott-index --display-name='OTT read-only URL inspection'
fi
pool=ott-github
provider=ott-actions
wif=(gcloud iam workload-identity-pools)
if ! "${wif[@]}" describe "$pool" --location=global >/dev/null 2>&1; then
  "${wif[@]}" create "$pool" --location=global --display-name='OTT GitHub'
fi
condition="assertion.repository_id=='1124090925' && assertion.repository_owner_id=='251842411' && assertion.ref=='refs/heads/main' && assertion.workflow_ref=='Luca-Ott/Ott-site/.github/workflows/ott-gsc.yml@refs/heads/main' && assertion.event_name in ['schedule','workflow_dispatch']"
if ! "${wif[@]}" providers describe "$provider" --location=global --workload-identity-pool="$pool" >/dev/null 2>&1; then
  "${wif[@]}" providers create-oidc "$provider" --location=global --workload-identity-pool="$pool" \
    --issuer-uri=https://token.actions.githubusercontent.com \
    --attribute-mapping='google.subject=assertion.sub,attribute.repository_id=assertion.repository_id' \
    --attribute-condition="$condition"
fi
member="principalSet://iam.googleapis.com/projects/$number/locations/global/workloadIdentityPools/$pool/attribute.repository_id/1124090925"
for delay in 0 10 20 30; do
  sleep "$delay"
  if gcloud iam service-accounts add-iam-policy-binding "$sa" --member="$member" --role=roles/iam.workloadIdentityUser --quiet >/dev/null; then
    printf '\nOTT_CONFIG %s %s\n' "$project" "$number"
    exit 0
  fi
done
exit 1
