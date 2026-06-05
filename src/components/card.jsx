import React from "react";
import img from "../assets/call.png";
import deleteIcon from "../assets/delete.png";

const Card = (props) => {
  return (
    <div className="">
      <div
        className={`p-3 gap-4 rounded shadow  w-82 flex items-center  ${props.user.color}`}
      >
        {/* Profile Image */}
        <img
          src={props.user.imgUrl || "https://via.placeholder.com/100"}
          alt="profile"
          className="w-14 h-14 rounded-full object-cover"
        />

        {/* Text */}
        <div className="flex flex-col grow">
          <h2 className="font-bold text-lg">{props.user.title}</h2>
          <p>{props.user.pnNo}</p>
        </div>

        {/* Call Icon */}
        <img
          src={img}
          alt="call"
          className="w-9 h-9 bg-gray-300 rounded-full p-1 cursor-pointer"
        />

        {/* ❌ Delete Button */}
        <img
          src={deleteIcon}
          alt="delete"
          className="w-9 h-9 bg-gray-300 rounded-full p-1 cursor-pointer"
          onClick={() => {
            props.handleDelete(props.user.id);
          }}
        />
      </div>
    </div>
  );
};

export default Card;
