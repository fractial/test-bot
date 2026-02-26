import { GuildMemberEditMeOptions } from "discord.js";

export class Kv extends Deno.Kv {
    getEditMe(
      key: string,
      options?: { consistency?: Deno.KvConsistencyLevel },
    ): Promise<Deno.KvEntryMaybe<GuildMemberEditMeOptions>> {
        return super.get(["editMe", key], options);
    }

    setEditMe(
      key: string,
      value: GuildMemberEditMeOptions,
      options?: { expireIn?: number },
    ): Promise<Deno.KvCommitResult> {
        return super.set(["editMe", key], value, options);
    }
}