import MasterDataCrud from "./MasterDataCrud";

const fields = [{ name: "nama_mapel", label: "Nama mata pelajaran" }];

function MapelCrud({ user, onLogout }) {
  return (
    <MasterDataCrud
      endpoint="/mapel"
      fields={fields}
      itemName="mata pelajaran"
      onLogout={onLogout}
      pageTitle="Kelola mata pelajaran"
      user={user}
    />
  );
}

export default MapelCrud;
