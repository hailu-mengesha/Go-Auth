package database
import(
	"log"
    //"github.com/gofiber/fiber/v2"
    "gorm.io/driver/mysql"
    "gorm.io/gorm"
	"github.com/hailu-mengesha/go_auth/models"
)
 
var DB *gorm.DB
func Connect(){
	conn, err := gorm.Open(mysql.Open("golang:Rootroot@123@tcp(localhost:3306)/jwt_project"), &gorm.Config{})
    if err != nil {
        log.Fatalf("Could not connect to the database: %v", err)
    }
	DB = conn

	conn.AutoMigrate(&models.User{})
}