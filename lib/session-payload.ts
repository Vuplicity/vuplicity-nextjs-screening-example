import type { CreateHostedScreeningSessionInput } from '@vuplicitychecks/sdk';

interface CreatePayloadParams {
  appBaseUrl: string;
  candidate: CreateHostedScreeningSessionInput['candidate'];
  packageName: string;
  includeMonitoring: boolean;
}

export const getAppBaseUrl = (): string => {
  return (process.env.APP_BASE_URL || 'http://localhost:3000').replace(/\/+$/, '');
};

export const createHostedScreeningSessionPayload = (
  params: CreatePayloadParams,
): CreateHostedScreeningSessionInput => ({
  candidate: params.candidate,
  package: params.packageName,
  include_monitoring: params.includeMonitoring,
  redirect_url: `${params.appBaseUrl}/screening/complete`,
  webhook_url: `${params.appBaseUrl}/api/vuplicity/webhooks`,
});
