// Cérebro do sistema
import { useState } from "react";
import { Asset } from "./types/Asset"; 
// import { AssetStatus } from "./types/Asset";

function app() {
    const [assets, setAssets] = useState<Asset[]>([]);
    
    function addAsset(newAsset: Asset) {
        setAssets((prevAssets) => [...prevAssets, newAsset]);
    }
    
    function deleteAsset() {
    
    }
    
    function updateAsset() {
    
    }
    
    return (
        <div>Inventário</div>;

        <button onClick={() => addAsset({ id:"1", nome: "Notebook Dell", tipo: "Notebook", Setor:"TI", status: "Em uso" })}></button>
    );

}

export default App;
