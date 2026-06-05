import { useState } from "react";
import Card from "./components/card";

const App = () => {
  const [title, settitle] = useState("");
  const [pnNo, setpnNo] = useState("");
  const [imgUrl, setImgUrl] = useState("");


  const localData = JSON.parse(localStorage.getItem("all-users")) || [];
  const [allUser, setallUser] = useState(localData);

  // 🎨 Function to generate random color
  const getRandomColor = () => {
    const colors = [
      "bg-red-200",
      "bg-green-200",   
      "bg-blue-200",
      "bg-yellow-200",
      "bg-purple-200",
      "bg-pink-200",
      "bg-indigo-200",
    ];

    return colors[Math.floor(Math.random() * colors.length)];
  };

  const submitHandler = (e) => {
    e.preventDefault();
    const oldUsers = [...allUser];
    oldUsers.push({  id: Date.now(), // 🔥 unique id
      title,
      pnNo,
      imgUrl,
      color: getRandomColor(), // 🎨 assign random color
    });

    setallUser(oldUsers);
    localStorage.setItem("all-users", JSON.stringify(oldUsers));

    settitle("");
    setpnNo("");
    setImgUrl("");
  };

  // ❌ Delete function (individual)
const handleDelete = (id) => {
  setallUser((prev) => {
    const next = prev.filter((user) => user.id !== id);
    localStorage.setItem("all-users", JSON.stringify(next));
    return next;
  });
};

  return (
    <div className="bg-white h-screen w-screen flex items-center justify-center flex-col gap-4">
      {/* Form */}
      <form onSubmit={submitHandler}>
        <div className="flex gap-2 flex-col">
          <input
            className="border-[2.5px] rounded text-center"
            type="text"
            placeholder="Enter Name"
            value={title}
            required
            onChange={(e) => settitle(e.target.value)}
          />

          <input
            className="border-[2.5px] rounded text-center"
            type="tel"
            placeholder="Enter Phone No"
            value={pnNo}
            required
            onChange={(e) => setpnNo(e.target.value)}
          />

          <input
            className="border-[2.5px] rounded text-center"
            type="text"
            placeholder="Paste Image URL"
            value={imgUrl}
            onChange={(e) => setImgUrl(e.target.value)}
          />

          <button
            type="submit"
            className="w-[40%] mb-10 text-sm font-semibold bg-green-600 p-2  rounded-lg hover:bg-green-500"
          >
            Submit
          </button>
        </div>
      </form>

      {/* Cards */}
      <div className="flex gap-4 flex-wrap justify-center [border-radius:10px]">
        {allUser.map((user) => {
          return (
            <Card
              user={user}
              key={user.id}
              handleDelete={handleDelete}
            />
          );
        })}
      </div>
    </div>
  );
};

export default App;
