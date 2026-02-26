import { supabaseAdmin } from "../config/supabase";
import { prisma } from "@rehab/db";
import { AppError } from "../middleware/errorHandler";
import type { LoginInput } from "@rehab/shared";

export const authService = {
  async login(input: LoginInput) {
    const { data, error } = await supabaseAdmin.auth.signInWithPassword({
      email: input.email,
      password: input.password,
    });

    if (error) {
      throw new AppError(401, "Invalid email or password");
    }

    const admin = await prisma.admin.findUnique({
      where: { email: input.email },
    });

    if (!admin) {
      throw new AppError(403, "User is not an authorized admin");
    }

    return {
      token: data.session.access_token,
      refreshToken: data.session.refresh_token,
      user: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        role: admin.role,
      },
    };
  },

  async logout(token: string) {
    const { error } = await supabaseAdmin.auth.admin.signOut(token);
    if (error) {
      throw new AppError(500, "Failed to logout");
    }
  },
};
