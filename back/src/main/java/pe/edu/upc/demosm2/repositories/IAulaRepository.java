package pe.edu.upc.demosm2.repositories;
import org.springframework.data.repository.query.Param;
import org.springframework.data.jpa.repository.Query;

import pe.edu.upc.demosm2.entities.Aula;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IAulaRepository extends JpaRepository<Aula,Long> {
    @Query(value="SELECT t.id_aula,t.nombre,t.seccion,t.capacidad,t.id_colegio FROM aulas t WHERE (:texto = '%' OR LOWER(t.nombre) LIKE :texto ESCAPE '!' OR LOWER(t.seccion) LIKE :texto ESCAPE '!') ORDER BY t.id_aula LIMIT :limite OFFSET :desplazamiento",nativeQuery=true)
    java.util.List<Object[]> pagina(@Param("texto") String texto,@Param("limite") int limite,@Param("desplazamiento") int desplazamiento);
    @Query(value="SELECT COUNT(*) FROM aulas t WHERE (:texto = '%' OR LOWER(t.nombre) LIKE :texto ESCAPE '!' OR LOWER(t.seccion) LIKE :texto ESCAPE '!')",nativeQuery=true)
    long contarPagina(@Param("texto") String texto);

    // Decisión: identificar brechas de infraestructura (colegios, aulas y aforo) por departamento y tipo de zona.
    // Tablas: colegios + aulas.
    @Query(value = """
            SELECT c.departamento AS departamento,
                   c.tipo_zona AS tipo_zona,
                   COUNT(DISTINCT c.id_colegio) AS total_colegios,
                   COUNT(a.id_aula) AS total_aulas,
                   SUM(COALESCE(a.capacidad, 0)) AS capacidad_total,
                   COALESCE(ROUND(AVG(a.capacidad), 2), 0.0) AS promedio_capacidad_por_aula,
                   COALESCE(
                       ROUND(100.0 * SUM(COALESCE(a.capacidad, 0))
                             / NULLIF(SUM(SUM(COALESCE(a.capacidad, 0))) OVER (), 0), 2),
                       0.0
                   ) AS porcentaje_capacidad_nacional
            FROM colegios c
            LEFT JOIN aulas a ON a.id_colegio = c.id_colegio
            WHERE (:departamento = '' OR LOWER(c.departamento) LIKE LOWER(CONCAT('%', :departamento, '%')))
            GROUP BY c.departamento, c.tipo_zona
            ORDER BY capacidad_total DESC, total_colegios DESC, c.departamento, c.tipo_zona
            """, nativeQuery = true)
    List<Object[]> infraestructuraPorDepartamento(@Param("departamento") String departamento);
}
