import MailIcon from "../assets/figma/topaction-mail.svg";
import BellIcon from "../assets/figma/topaction-bell.svg";
import ChatIcon from "../assets/figma/topaction-chat.svg";
import SettingsIcon from "../assets/figma/topaction-settings.svg";
import Looper from "../assets/figma/looper-group.svg";
import UserHex from "../assets/figma/user-hexagon.png";
import Anne from "../assets/figma/member-anne.png";
import Miriam from "../assets/figma/member-miriam.png";
import Marie from "../assets/figma/member-marie.png";
import Mark from "../assets/figma/member-mark.png";

export default function Inspector() {
  return (
    <aside
      className="h-full w-full md:w-[244px] bg-[#2C2F48] inner-border-l flex flex-col"
      aria-label="Inspector"
    >
      <div className="h-11 flex items-center justify-between px-3 border-b border-white/10">
        <img src={MailIcon} alt="Mail" className="size-6 opacity-80" />
        <img src={BellIcon} alt="Notifications" className="size-6 opacity-80" />
        <img src={ChatIcon} alt="Chat" className="size-6 opacity-80" />
        <img src={SettingsIcon} alt="Settings" className="size-6 opacity-60" />
      </div>

      <div className="px-3 pt-3">
        <div className="relative w-[220px] h-[242px] mx-auto">
          <img
            src={Looper}
            alt="Concentric rings"
            className="absolute inset-0 w-full h-full"
          />
          <img
            src={UserHex}
            alt="User"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          />
        </div>
        <div className="mt-2 text-center">
          <div className="text-[17px] font-bold leading-tight">
            Sophie Fortune
          </div>
          <div className="text-[15px] text-white/40 leading-tight mt-1">
            @sophiefortune
          </div>
        </div>
      </div>

      <div className="mt-6 px-4">
        <div className="flex items-center justify-between py-2">
          <div className="text-[15px] text-white/55">New Members</div>
          <button className="text-[15px] text-white/25">See all</button>
        </div>

        <div className="space-y-2">
          <MemberRow img={Anne} name="Anne Couture" time="5 min ago" />
          <MemberRow img={Miriam} name="Miriam Soleil" time="20 min ago" />
          <MemberRow img={Marie} name="Marie Laval" time="35 min ago" />
          <MemberRow img={Mark} name="Mark Morain" time="40 min ago" />
        </div>
      </div>

      <div className="mt-auto py-4 text-center text-white/55">Follow me</div>
    </aside>
  );
}

function MemberRow({
  img,
  name,
  time,
}: {
  img: string;
  name: string;
  time: string;
}) {
  return (
    <div className="mx-auto w-[212px] max-w-full rounded bg-white/30">
      <div className="flex items-center gap-2 pl-2 py-2">
        <img src={img} alt={name} className="w-11 h-11 shrink-0" />
        <div className="min-w-0">
          <div className="text-white text-[15px] leading-tight font-medium truncate">
            {name}
          </div>
          <div className="text-white/70 text-[13px] leading-tight mt-0.5">
            {time}
          </div>
        </div>
      </div>
    </div>
  );
}
