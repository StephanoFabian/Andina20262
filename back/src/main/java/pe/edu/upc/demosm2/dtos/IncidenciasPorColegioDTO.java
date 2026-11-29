package pe.edu.upc.demosm2.dtos;

import java.time.LocalDate;

public class IncidenciasPorColegioDTO {
    private String colegio;
    private String departamento;
    private String tipoZona;
    private Long totalIncidencias;
    private Long pendientes;
    private Long resueltas;
    private Long altaOCritica;
    private Double porcentajeResolucion;
    private LocalDate ultimaIncidencia;

    public String getColegio() {
        return colegio;
    }

    public void setColegio(String colegio) {
        this.colegio = colegio;
    }

    public String getDepartamento() {
        return departamento;
    }

    public void setDepartamento(String departamento) {
        this.departamento = departamento;
    }

    public String getTipoZona() {
        return tipoZona;
    }

    public void setTipoZona(String tipoZona) {
        this.tipoZona = tipoZona;
    }

    public Long getTotalIncidencias() {
        return totalIncidencias;
    }

    public void setTotalIncidencias(Long totalIncidencias) {
        this.totalIncidencias = totalIncidencias;
    }

    public Long getPendientes() {
        return pendientes;
    }

    public void setPendientes(Long pendientes) {
        this.pendientes = pendientes;
    }

    public Long getResueltas() {
        return resueltas;
    }

    public void setResueltas(Long resueltas) {
        this.resueltas = resueltas;
    }

    public Long getAltaOCritica() {
        return altaOCritica;
    }

    public void setAltaOCritica(Long altaOCritica) {
        this.altaOCritica = altaOCritica;
    }

    public Double getPorcentajeResolucion() {
        return porcentajeResolucion;
    }

    public void setPorcentajeResolucion(Double porcentajeResolucion) {
        this.porcentajeResolucion = porcentajeResolucion;
    }

    public LocalDate getUltimaIncidencia() {
        return ultimaIncidencia;
    }

    public void setUltimaIncidencia(LocalDate ultimaIncidencia) {
        this.ultimaIncidencia = ultimaIncidencia;
    }
}