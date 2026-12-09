import MasterDataCrud from "./MasterDataCrud";

const fields = [
  { name: "nama_ruangan", label: "Nama ruangan" },
  { name: "lantai", label: "Lantai" },
];

function RuanganCrud({ user, onLogout }) {
  return (
    <MasterDataCrud
      endpoint="/ruangan"
      fields={fields}
      itemName="ruangan"
      onLogout={onLogout}
      pageTitle="Kelola ruangan"
      user={user}
    />
  );
}

export default RuanganCrud;
