import { getUsername } from "../../utils/helpers";
import { formatDistanceStrict } from "date-fns";
import { tr } from "date-fns/locale";
import { MdEdit } from "react-icons/md";

const UserInfo = ({ post }) => {
  // tarihi date formatına çevir
  let date = post?.createdAt?.toDate();

  // oluşturulan tarih üzerinden ne kadar geçti
  date = formatDistanceStrict(date || new Date(), new Date(), { addSuffix: true, locale: tr });

  return (
    <div className="flex items-center gap-2 whitespace-nowrap text-zinc-400">
      <p className="text-white font-semibold">{post.user.name}</p>
      <p className="text-sm">{getUsername(post.user.name)}</p>
      <p className="text-xs">{date}</p>

      {post.updatedAt && (
        <div>
          <MdEdit className="md:hidden" />
          <span className="max-md:hidden text-xs">* düzenlendi</span>
        </div>
      )}
    </div>
  );
};

export default UserInfo;
