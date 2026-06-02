import { useRouter } from "next/router";
import { toast, Toaster } from "react-hot-toast";
import { useState } from "react";
import styles from "./SearchBar.module.css";

function SearchBar() {
  const router = useRouter();
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");

  const searchHandler = () => {
    if (min && max) {
      router.push(`/filter/${min}/${max}`);
    } else {
      toast.error("Price inputs are empty!");
    }
  };

  return (
    <>
      <Toaster />
      <div className={styles.container}>
        <div>
          <input
            placeholder="Enter min-price"
            value={min}
            onChange={(e) => setMin(e.target.value)}
          />
          <input
            placeholder="Enter max-price"
            value={max}
            onChange={(e) => setMax(e.target.value)}
          />
        </div>
        <button onClick={searchHandler}>Search</button>
      </div>
    </>
  );
}

export default SearchBar;
