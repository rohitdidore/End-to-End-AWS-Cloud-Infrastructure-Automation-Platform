import boto3
import urllib.parse
from datetime import datetime

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('ProjectFileMetadata')

def lambda_handler(event, context):
    for record in event['Records']:
        bucket = record['s3']['bucket']['name']
        key = urllib.parse.unquote_plus(record['s3']['object']['key'])

        table.put_item(
            Item={
                'FileName': key,
                'BucketName': bucket,
                'UploadTime': datetime.utcnow().isoformat()
            }
        )

    return {'statusCode': 200, 'body': 'Metadata saved'}
