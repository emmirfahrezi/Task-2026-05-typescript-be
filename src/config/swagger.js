const swaggerJSDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "UrbanSolve API Documentation",
      version: "1.0.0",
      description: "Dokumentasi API untuk task backend UrbanSolve",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Development Server",
      },
    ],
    tags: [
      {
        name: "Users",
        description: "API untuk manajemen User"
      },
      {
        name: "Divisi",
        description: "API untuk manajemen Divisi"
      }
    ],
    paths: {
      "/users": {
        get: {
          tags: ["Users"],
          summary: "Mendapatkan semua data user",
          responses: {
            "200": {
              description: "Berhasil mendapatkan data user"
            }
          }
        },
        post: {
          tags: ["Users"],
          summary: "Membuat user baru",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    nama: {
                      type: "string"
                    },
                    divisi_id: {
                      type: "integer"
                    }
                  }
                }
              }
            }
          },
          responses: {
            "201": {
              description: "Berhasil menambahkan user"
            }
          }
        }
      },
      "/users/{id}": {
        get: {
          tags: ["Users"],
          summary: "Mendapatkan detail user berdasarkan ID",
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: {
                type: "integer"
              }
            }
          ],
          responses: {
            "200": {
              description: "Berhasil mendapatkan detail user"
            },
            "404": {
              description: "User tidak ditemukan"
            }
          }
        },
        put: {
          tags: ["Users"],
          summary: "Mengupdate user berdasarkan ID",
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: {
                type: "integer"
              }
            }
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    nama: {
                      type: "string"
                    },
                    divisi_id: {
                      type: "integer"
                    }
                  }
                }
              }
            }
          },
          responses: {
            "200": {
              description: "Berhasil mengupdate user"
            },
            "404": {
              description: "User tidak ditemukan"
            }
          }
        },
        delete: {
          tags: ["Users"],
          summary: "Menghapus user berdasarkan ID",
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: {
                type: "integer"
              }
            }
          ],
          responses: {
            "200": {
              description: "Berhasil menghapus user"
            },
            "404": {
              description: "User tidak ditemukan"
            }
          }
        }
      },
      "/divisi": {
        get: {
          tags: ["Divisi"],
          summary: "Mendapatkan semua data divisi",
          responses: {
            "200": {
              description: "Berhasil mendapatkan data divisi"
            }
          }
        },
        post: {
          tags: ["Divisi"],
          summary: "Membuat divisi baru",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    nama_divisi: {
                      type: "string"
                    }
                  }
                }
              }
            }
          },
          responses: {
            "201": {
              description: "Berhasil menambahkan divisi"
            }
          }
        }
      },
      "/divisi/{id}": {
        get: {
          tags: ["Divisi"],
          summary: "Mendapatkan detail divisi berdasarkan ID",
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: {
                type: "integer"
              }
            }
          ],
          responses: {
            "200": {
              description: "Berhasil mendapatkan detail divisi"
            },
            "404": {
              description: "Divisi tidak ditemukan"
            }
          }
        },
        put: {
          tags: ["Divisi"],
          summary: "Mengupdate divisi berdasarkan ID",
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: {
                type: "integer"
              }
            }
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    nama_divisi: {
                      type: "string"
                    }
                  }
                }
              }
            }
          },
          responses: {
            "200": {
              description: "Berhasil mengupdate divisi"
            },
            "404": {
              description: "Divisi tidak ditemukan"
            }
          }
        },
        delete: {
          tags: ["Divisi"],
          summary: "Menghapus divisi berdasarkan ID",
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: {
                type: "integer"
              }
            }
          ],
          responses: {
            "200": {
              description: "Berhasil menghapus divisi"
            },
            "404": {
              description: "Divisi tidak ditemukan"
            }
          }
        }
      }
    }
  },
  // Karena kita menulis dokumentasi langsung di atas, kita tidak perlu membaca isi file rute lagi
  apis: [], 
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
