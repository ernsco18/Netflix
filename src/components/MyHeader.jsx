import { FaThList, FaThLarge } from "react-icons/fa";

const MyHeader = () => {
  return (
    <div className="section-header mb-3 bg-transparent">
      <div className="d-flex align-items-center justify-content-between g-3">
        <div className="d-flex align-items-center">
          <h2 className="me-4 d-flex align-items-center fs-2 fw-bold">TV Shows</h2>

          <div className="d-flex align-items-center gap-4">
            <select defaultValue="Generi" role="button" className="bg-black text-white py-1 ps-2 pe-5 border-secondary">
              <option value="Generi" disabled>
                Generi
              </option>
              <option>Azione</option>
              <option>Thriller</option>
              <option>Comico</option>
              <option>Horror</option>
            </select>
          </div>
        </div>

        <div className="d-none d-md-flex">
          <button className="griglia-btn">
            <FaThList />
          </button>
          <button className="griglia-btn">
            <FaThLarge />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyHeader;
