import { SetMetadata } from "@nestjs/common";

export const SKIP_PREMISSIONS_KEY = 'skipPermissions';
export const SkipPermissions = () => SetMetadata(SKIP_PREMISSIONS_KEY, true);