import type { z } from "zod";

import type { changePasswordSchema } from "../_schema/changePasswordSchema";

export type ChangePasswordValues = z.infer<typeof changePasswordSchema>;
