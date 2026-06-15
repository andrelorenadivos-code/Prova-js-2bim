import { profissionais } from "./objetos.js";
const gridProfissionais = document.querySelector("#gridProfissionais");

let totalProfissionais = 0;
let totalMestrado = 0;
let somaValorHora = 0;

profissionais.forEach(profissional => {

    // cards times
    gridProfissionais.innerHTML += ` 
        <div class="col-md-6 col-lg-4 my-3"> 
            <div class="card border-0 shadow"> 
                <div class="d-flex flex-column align-items-center justify-content-start p-3 my-0"> 
                    <img src="${profissional.foto}" alt="${profissional.nome}" class="my-2 img-fluid"> 
 
                    <h4 class="mx-1 my-0 text-primary"> 
                        ${profissional.nome} 
                    </h4> 
 
                    <h5 class="mx-1 my-1"> 
                        ${profissional.profissao} 
                    </h5> 
 
                    <h6 class="mx-1 my-0"> 
                        ${profissional.formacao} 
                    </h6> 
                </div> 
 
                <div class="card-body py-2"> 
                    <hr class="my-0"> 
 
                    <p class="my-1"> 
                        <span class="fw-bold text-primary">Área:</span> 
                        ${profissional.area} 
                    </p> 
 
                    <p class="my-2"> 
                        <span class="fw-bold text-primary">Local:</span> 
                        ${profissional.local} 
                    </p> 
 
                    <p class="my-1"> 
                        <span class="fw-bold text-primary">Bio:</span> 
                        ${profissional.shortBio} 
                    </p> 
 
                    <hr class="my-1"> 
 
                    <div class="my-2 d-flex align-items-center"> 
                        <img src="./images/link.png" class="me-1"> 
                        <a href="${profissional.linkedin}" target="_blank"> 
                            LinkedIn 
                        </a> 
                    </div> 
 
                    <div class="my-2 d-flex align-items-center"> 
                        <img src="./images/mail.png" class="me-1"> 
                        ${profissional.email} 
                    </div> 
 
                    <hr class="my-1"> 
 
                    <p class="text-center fs-3 text-primary m-0"> 
                        R$ ${profissional.valorHora} / hora 
                    </p> 
 
                    <hr class="my-1"> 
 
                    <div class="text-center my-3"> 
                        <a href="${profissional.linkedin}" target="_blank" 
                           class="btn btn-primary w-100 fs-5 mt-3 px-5"> 
                           Conectar 
                        </a> 
                    </div> 
                </div> 
            </div> 
        </div> 
    `;

    // contando profissionais 
    totalProfissionais++;

    //valor da hora 
    somaValorHora += profissional.valorHora;  
});

// média 
const mediaHora = somaValorHora / totalProfissionais;


// resultados 
document.querySelector("#totalProfissionais").textContent = totalProfissionais;
document.querySelector("#mediaHora").textContent = mediaHora;