import { Observable } from 'rxjs';
import { Component, OnInit } from "@angular/core";
import {Api} from '../servicio/api';
import { CommonModule } from '@angular/common';

@Component({
    templateUrl: './catalogo.html',
    imports: [CommonModule],
    styleUrl: './catalogo.css'   
})

export class CatalogoComponent implements OnInit{
    constructor(private api: Api){}
    
    modelos : any[] = [];

    ngOnInit(): void {
        this.listarModelos();
    }

    listarModelos(){
        this.api.getModelos().subscribe(
        {
            next:(data) =>{               
                this.modelos = data;
                console.log(this.modelos);
                
            },
            error:(e)=>{
                console.log(e)
            }
        }            
        )
    }
}